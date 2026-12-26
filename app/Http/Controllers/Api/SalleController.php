<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreSalleRequest;
use App\Http\Requests\Api\UpdateSalleRequest;
use App\Models\Prestataire;
use App\Models\Salle;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SalleController extends Controller
{
    // ============================================
    // GET /api/salles
    // Liste les salles avec filtres optionnels :
    // - ?ville=Marrakech
    // - ?capacite=200 (capacité minimum requise)
    // - ?budget_max=30000 (prix soirée max)
    // - ?quartier=Palmeraie
    // ============================================
    public function index(Request $request): JsonResponse
    {
        // On commence avec une requête de base : toutes les salles
        // avec leurs prestataires (pour avoir le nom, description, note, etc.)
        // On charge uniquement les salles dont le prestataire existe ET est vérifié
        $query = Salle::with(['prestataire.photos' => function ($q) {
                $q->orderBy('ordre')->orderBy('id');
            }])
            ->whereHas('prestataire', function ($q) {
                $q->where('statut_verifie', true);
            });

        // Filtre par ville (cherche dans la table prestataires)
        if ($request->filled('ville')) {
            $query->whereHas('prestataire', function ($q) use ($request) {
                $q->where('ville_principale', 'like', '%' . $request->ville . '%');
            });
        }

        // Filtre par capacité minimum requise
        // Ex: si l'utilisateur veut une salle pour 200 personnes,
        // on cherche les salles dont capacite_max >= 200
        if ($request->filled('capacite')) {
            $query->where('capacite_max', '>=', $request->capacite);
        }

        // Filtre par budget maximum (sur le prix soirée)
        if ($request->filled('budget_max')) {
            $query->where('prix_soiree', '<=', $request->budget_max);
        }

        // Filtre par quartier
        if ($request->filled('quartier')) {
            $query->where('quartier', 'like', '%' . $request->quartier . '%');
        }

        // On exécute la requête. Pagination de 20 par page par défaut.
        $salles = $query->paginate(20);

        return response()->json($salles);
    }

    // ============================================
    // GET /api/salles/{id}
    // Détails complets d'une salle
    // ============================================
    public function show(int $id): JsonResponse
    {
        // On charge la salle + prestataire + photos en une seule requête
        $salle = Salle::with(['prestataire.photos'])->find($id);

        if (! $salle) {
            return response()->json([
                'message' => 'Salle introuvable',
            ], 404);
        }

        // Si le prestataire n'est pas vérifié, on cache la salle au public
        if (! $salle->prestataire->statut_verifie) {
            return response()->json([
                'message' => 'Salle introuvable',
            ], 404);
        }

        // Incrémenter le compteur de vues du prestataire
        // (visible dans son tableau de bord côté pro)
        $salle->prestataire->increment('nb_vues');

        return response()->json([
            'salle' => $salle,
        ]);
    }

    // ============================================
    // POST /api/salles
    // Créer une salle (réservé aux prestataires connectés)
    // Crée 1 prestataire + 1 salle dans une transaction
    // ============================================
    public function store(StoreSalleRequest $request): JsonResponse
    {
        $user = $request->user();

        // Empêcher un prestataire de créer plusieurs salles
        // (un compte = une salle)
        if ($user->prestataire) {
            return response()->json([
                'message' => 'Vous avez déjà un profil prestataire. Utilisez la modification.',
            ], 422);
        }

        $donnees = $request->validated();

        // Transaction : si une opération échoue, on annule tout
        $resultat = DB::transaction(function () use ($user, $donnees) {
            // Étape 1 : créer le prestataire
            $prestataire = Prestataire::create([
                'user_id' => $user->id,
                'type' => 'salle',
                'nom_etablissement' => $donnees['nom_etablissement'],
                'description' => $donnees['description'],
                'ville_principale' => $donnees['ville_principale'],
                'adresse' => $donnees['adresse'],
                'annee_creation' => $donnees['annee_creation'] ?? null,
                'statut_verifie' => false, // Doit être validé par un admin
            ]);

            // Étape 2 : créer la salle associée
            $salle = Salle::create([
                'prestataire_id' => $prestataire->id,
                'quartier' => $donnees['quartier'],
                'latitude' => $donnees['latitude'],
                'longitude' => $donnees['longitude'],
                'capacite_min' => $donnees['capacite_min'],
                'capacite_max' => $donnees['capacite_max'],
                'prix_journee' => $donnees['prix_journee'] ?? null,
                'prix_soiree' => $donnees['prix_soiree'] ?? null,
                'prix_weekend' => $donnees['prix_weekend'] ?? null,
                'nb_parking' => $donnees['nb_parking'] ?? 0,
                'services_inclus' => $donnees['services_inclus'] ?? [],
                'traiteur_libre' => $donnees['traiteur_libre'] ?? true,
            ]);

            return ['prestataire' => $prestataire, 'salle' => $salle];
        });

        return response()->json([
            'message' => 'Salle créée avec succès. Elle sera visible après validation par un administrateur.',
            'salle' => $resultat['salle']->load('prestataire'),
        ], 201);
    }

    // ============================================
    // PUT /api/salles/{id}
    // Modifier une salle (uniquement le propriétaire)
    // ============================================
    public function update(UpdateSalleRequest $request, int $id): JsonResponse
    {
        $user = $request->user();
        $salle = Salle::with('prestataire')->find($id);

        if (! $salle) {
            return response()->json([
                'message' => 'Salle introuvable',
            ], 404);
        }

        // Vérifier que le user connecté est bien le propriétaire de la salle
        if ($salle->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez modifier que votre propre salle',
            ], 403);
        }

        $donnees = $request->validated();

        // On sépare les champs prestataire des champs salle
        $champsPrestataire = array_intersect_key($donnees, array_flip([
            'nom_etablissement',
            'description',
            'ville_principale',
            'adresse',
            'annee_creation',
        ]));

        $champsSalle = array_intersect_key($donnees, array_flip([
            'quartier',
            'latitude',
            'longitude',
            'capacite_min',
            'capacite_max',
            'prix_journee',
            'prix_soiree',
            'prix_weekend',
            'nb_parking',
            'services_inclus',
            'traiteur_libre',
        ]));

        DB::transaction(function () use ($salle, $champsPrestataire, $champsSalle) {
            if (! empty($champsPrestataire)) {
                $salle->prestataire->update($champsPrestataire);
            }
            if (! empty($champsSalle)) {
                $salle->update($champsSalle);
            }
        });

        return response()->json([
            'message' => 'Salle mise à jour',
            'salle' => $salle->fresh()->load('prestataire'),
        ]);
    }

    // ============================================
    // DELETE /api/salles/{id}
    // Supprimer une salle (uniquement le propriétaire)
    // ============================================
    public function destroy(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $salle = Salle::with('prestataire')->find($id);

        if (! $salle) {
            return response()->json([
                'message' => 'Salle introuvable',
            ], 404);
        }

        // Vérifier que le user connecté est bien le propriétaire
        if ($salle->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez supprimer que votre propre salle',
            ], 403);
        }

        // La suppression du prestataire entraîne la suppression de la salle
        // (cascade configuré dans la migration)
        $salle->prestataire->delete();

        return response()->json([
            'message' => 'Salle supprimée',
        ]);
    }

    // ============================================
    // GET /api/salles/mes-salles
    // Retourne la (ou les) salle(s) du prestataire connecté
    // ============================================
    public function mesSalles(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user->prestataire) {
            return response()->json([
                'salles' => [],
            ]);
        }

        $salles = Salle::with('prestataire')
            ->where('prestataire_id', $user->prestataire->id)
            ->get();

        return response()->json([
            'salles' => $salles,
        ]);
    }
}