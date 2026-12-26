<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreTraiteurRequest;
use App\Http\Requests\Api\UpdateTraiteurRequest;
use App\Models\Prestataire;
use App\Models\Traiteur;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TraiteurController extends Controller
{
    // ============================================
    // GET /api/traiteurs
    // Liste les traiteurs avec filtres optionnels :
    // - ?ville=Marrakech
    // - ?type_cuisine=marocaine_traditionnelle
    // - ?min_personnes=200
    // - ?prix_max=300 (prix max par personne, calculé sur la formule la moins chère)
    // ============================================
    public function index(Request $request): JsonResponse
    {
        // On charge les traiteurs avec leur prestataire ET leurs formules actives
        $query = Traiteur::with([
            'prestataire' => function ($q) {
                $q->where('statut_verifie', true);
            },
            'prestataire.photos' => function ($q) {
                $q->orderBy('ordre')->orderBy('id');
            },
            'formulesActives',
        ]);

        // Filtre par ville
        if ($request->filled('ville')) {
            $query->whereHas('prestataire', function ($q) use ($request) {
                $q->where('ville_principale', 'like', '%' . $request->ville . '%');
            });
        }

        // Filtre par type de cuisine
        if ($request->filled('type_cuisine')) {
            $query->where('type_cuisine', 'like', '%' . $request->type_cuisine . '%');
        }

        // Filtre par capacité minimum
        if ($request->filled('min_personnes')) {
            $query->where('min_personnes', '<=', $request->min_personnes);
        }

        // Filtre par prix max par personne
        if ($request->filled('prix_max')) {
            $query->whereHas('formulesActives', function ($q) use ($request) {
                $q->where('prix_par_personne', '<=', $request->prix_max);
            });
        }

        // Pagination
        $traiteurs = $query->paginate(20);

        return response()->json($traiteurs);
    }

    // ============================================
    // GET /api/traiteurs/{id}
    // Détails complets d'un traiteur
    // ============================================
    public function show(int $id): JsonResponse
    {
        $traiteur = Traiteur::with([
            'prestataire.photos',
            'formulesActives',
        ])->find($id);

        if (! $traiteur) {
            return response()->json([
                'message' => 'Traiteur introuvable',
            ], 404);
        }

        // Masquer les prestataires non validés
        if (! $traiteur->prestataire->statut_verifie) {
            return response()->json([
                'message' => 'Traiteur introuvable',
            ], 404);
        }

        // Incrémenter les vues
        $traiteur->prestataire->increment('nb_vues');

        return response()->json([
            'traiteur' => $traiteur,
        ]);
    }

    // ============================================
    // GET /api/traiteurs/mon-traiteur
    // Retourne le traiteur du prestataire connecté
    // ============================================
    public function monTraiteur(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user->prestataire) {
            return response()->json([
                'traiteur' => null,
            ]);
        }

        $traiteur = Traiteur::with([
            'prestataire',
            'formulesActives',
        ])
            ->where('prestataire_id', $user->prestataire->id)
            ->first();

        return response()->json([
            'traiteur' => $traiteur,
        ]);
    }

    // ============================================
    // POST /api/traiteurs
    // Créer un traiteur
    // ============================================
    public function store(StoreTraiteurRequest $request): JsonResponse
    {
        $user = $request->user();
        $donnees = $request->validated();

        // Empêcher plusieurs traiteurs
        if ($user->prestataire && $user->prestataire->traiteur) {
            return response()->json([
                'message' => 'Vous avez déjà un profil traiteur.',
            ], 422);
        }

        $resultat = DB::transaction(function () use ($user, $donnees) {

            // Utiliser le prestataire existant ou créer un nouveau
            $prestataire = $user->prestataire ?? Prestataire::create([
                'user_id' => $user->id,
                'type' => 'traiteur',
                'nom_etablissement' => $donnees['nom_etablissement'],
                'description' => $donnees['description'],
                'ville_principale' => $donnees['ville_principale'],
                'adresse' => $donnees['adresse'],
                'annee_creation' => $donnees['annee_creation'] ?? null,
                'statut_verifie' => false,
            ]);

            // Créer le traiteur
            $traiteur = Traiteur::create([
                'prestataire_id' => $prestataire->id,
                'type_cuisine' => $donnees['type_cuisine'],
                'min_personnes' => $donnees['min_personnes'],
                'ratio_service' => $donnees['ratio_service'] ?? null,
                'zones_couverture' => $donnees['zones_couverture'] ?? [],
                'options_speciales' => $donnees['options_speciales'] ?? [],
                'delai_min_jours' => $donnees['delai_min_jours'] ?? 30,
            ]);

            return [
                'prestataire' => $prestataire,
                'traiteur' => $traiteur,
            ];
        });

        return response()->json([
            'message' => 'Traiteur créé avec succès. Il sera visible après validation par un administrateur.',
            'traiteur' => $resultat['traiteur']->load('prestataire'),
        ], 201);
    }

    // ============================================
    // PUT /api/traiteurs/{id}
    // Modifier un traiteur
    // ============================================
    public function update(UpdateTraiteurRequest $request, int $id): JsonResponse
    {
        $user = $request->user();

        $traiteur = Traiteur::with('prestataire')->find($id);

        if (! $traiteur) {
            return response()->json([
                'message' => 'Traiteur introuvable',
            ], 404);
        }

        // Vérifier le propriétaire
        if ($traiteur->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez modifier que votre propre traiteur',
            ], 403);
        }

        $donnees = $request->validated();

        // Champs prestataire
        $champsPrestataire = array_intersect_key($donnees, array_flip([
            'nom_etablissement',
            'description',
            'ville_principale',
            'adresse',
            'annee_creation',
        ]));

        // Champs traiteur
        $champsTraiteur = array_intersect_key($donnees, array_flip([
            'type_cuisine',
            'min_personnes',
            'ratio_service',
            'zones_couverture',
            'options_speciales',
            'delai_min_jours',
        ]));

        DB::transaction(function () use (
            $traiteur,
            $champsPrestataire,
            $champsTraiteur
        ) {
            if (! empty($champsPrestataire)) {
                $traiteur->prestataire->update($champsPrestataire);
            }

            if (! empty($champsTraiteur)) {
                $traiteur->update($champsTraiteur);
            }
        });

        return response()->json([
            'message' => 'Traiteur mis à jour',
            'traiteur' => $traiteur->fresh()->load('prestataire'),
        ]);
    }

    // ============================================
    // DELETE /api/traiteurs/{id}
    // Supprimer un traiteur
    // ============================================
    public function destroy(Request $request, int $id): JsonResponse
    {
        $user = $request->user();

        $traiteur = Traiteur::with('prestataire')->find($id);

        if (! $traiteur) {
            return response()->json([
                'message' => 'Traiteur introuvable',
            ], 404);
        }

        // Vérifier le propriétaire
        if ($traiteur->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez supprimer que votre propre traiteur',
            ], 403);
        }

        // Supprime aussi le traiteur + formules via cascade
        $traiteur->prestataire->delete();

        return response()->json([
            'message' => 'Traiteur supprimé',
        ]);
    }
}