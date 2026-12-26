<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\RepondreAvisRequest;
use App\Http\Requests\Api\StoreAvisRequest;
use App\Models\Avis;
use App\Models\Devis;
use App\Models\Prestataire;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AvisController extends Controller
{
    // ============================================
    // GET /api/prestataires/{id}/avis
    // Liste publique des avis d'un prestataire
    // Trié par date (plus récents en premier)
    // ============================================
    public function indexParPrestataire(int $prestataireId): JsonResponse
    {
        $prestataire = Prestataire::find($prestataireId);

        if (! $prestataire || ! $prestataire->statut_verifie) {
            return response()->json([
                'message' => 'Prestataire introuvable',
            ], 404);
        }

        $avis = Avis::with('couple:id,name,prenom,ville')
            ->where('prestataire_id', $prestataireId)
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        // Calcul des statistiques globales (pour affichage du résumé en haut de la liste)
        $statistiques = [
            'total' => Avis::where('prestataire_id', $prestataireId)->count(),
            'note_moyenne' => round(Avis::where('prestataire_id', $prestataireId)->avg('note_globale') ?? 0, 1),
            'moyennes_detaillees' => [
                'qualite' => round(Avis::where('prestataire_id', $prestataireId)->avg('note_qualite') ?? 0, 1),
                'ponctualite' => round(Avis::where('prestataire_id', $prestataireId)->avg('note_ponctualite') ?? 0, 1),
                'service' => round(Avis::where('prestataire_id', $prestataireId)->avg('note_service') ?? 0, 1),
                'qualite_prix' => round(Avis::where('prestataire_id', $prestataireId)->avg('note_qualite_prix') ?? 0, 1),
            ],
        ];

        return response()->json([
            'avis' => $avis,
            'statistiques' => $statistiques,
        ]);
    }

    // ============================================
    // POST /api/avis
    // Un couple poste un avis sur un prestataire
    // Marqué "verifie" automatiquement si un devis accepté existe
    // ============================================
    public function store(StoreAvisRequest $request): JsonResponse
    {
        $user = $request->user();
        $donnees = $request->validated();

        // Vérifier qu'il n'y a pas déjà un avis du même couple sur le même prestataire
        $existant = Avis::where('couple_id', $user->id)
            ->where('prestataire_id', $donnees['prestataire_id'])
            ->first();

        if ($existant) {
            return response()->json([
                'message' => 'Vous avez déjà laissé un avis pour ce prestataire',
            ], 422);
        }

        // Vérifier si le couple a un devis ACCEPTÉ avec ce prestataire
        // Si oui, l'avis est marqué comme "vérifié" (badge vert sur la fiche)
        $devisAccepte = Devis::where('couple_id', $user->id)
            ->where('prestataire_id', $donnees['prestataire_id'])
            ->where('statut', 'accepte')
            ->exists();

        $donnees['couple_id'] = $user->id;
        $donnees['verifie'] = $devisAccepte;

        // Création de l'avis et mise à jour de la note moyenne du prestataire (atomique)
        $avis = DB::transaction(function () use ($donnees) {
            $avis = Avis::create($donnees);

            // Recalculer la note moyenne du prestataire
            $nouvelleMoyenne = Avis::where('prestataire_id', $donnees['prestataire_id'])
                ->avg('note_globale');

            Prestataire::where('id', $donnees['prestataire_id'])
                ->update(['note_moyenne' => round($nouvelleMoyenne, 2)]);

            return $avis;
        });

        return response()->json([
            'message' => 'Avis publié avec succès',
            'avis' => $avis,
        ], 201);
    }

    // ============================================
    // POST /api/avis/{id}/repondre
    // Le prestataire répond publiquement à un avis le concernant
    // ============================================
    public function repondre(RepondreAvisRequest $request, int $id): JsonResponse
    {
        $user = $request->user();
        $avis = Avis::with('prestataire')->find($id);

        if (! $avis) {
            return response()->json([
                'message' => 'Avis introuvable',
            ], 404);
        }

        // Vérifier que le user est bien le prestataire concerné
        if ($avis->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez répondre qu\'aux avis sur votre propre établissement',
            ], 403);
        }

        // Vérifier qu'il n'y a pas déjà une réponse
        if ($avis->reponse_prestataire) {
            return response()->json([
                'message' => 'Vous avez déjà répondu à cet avis',
            ], 422);
        }

        $avis->update([
            'reponse_prestataire' => $request->validated()['reponse_prestataire'],
        ]);

        return response()->json([
            'message' => 'Réponse publiée',
            'avis' => $avis->fresh(),
        ]);
    }
}