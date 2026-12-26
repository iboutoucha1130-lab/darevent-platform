<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\RepondreDevisRequest;
use App\Http\Requests\Api\StoreDevisRequest;
use App\Models\Devis;
use App\Models\Disponibilite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DevisController extends Controller
{
    // ============================================
    // POST /api/devis
    // Un couple envoie une demande de devis à un prestataire
    // ============================================
    public function store(StoreDevisRequest $request): JsonResponse
    {
        $user = $request->user();
        $donnees = $request->validated();

        $donnees['couple_id'] = $user->id;
        $donnees['statut'] = 'en_attente';

        $devis = Devis::create($donnees);

        return response()->json([
            'message' => 'Demande de devis envoyée',
            'devis' => $devis->load(['prestataire', 'formule']),
        ], 201);
    }

    // ============================================
    // GET /api/devis/mes-demandes
    // Le couple voit toutes ses demandes envoyées
    // Filtres optionnels : ?statut=en_attente|repondu|accepte|refuse
    // ============================================
    public function mesDemandes(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = Devis::with(['prestataire', 'formule'])
            ->where('couple_id', $user->id);

        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }

        $devis = $query->orderBy('created_at', 'desc')->paginate(20);

        return response()->json($devis);
    }

    // ============================================
    // GET /api/devis/recus
    // Le prestataire voit toutes les demandes qu'il a reçues
    // Filtres optionnels : ?statut=en_attente|repondu|accepte|refuse
    // ============================================
    public function recus(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user->prestataire) {
            return response()->json([
                'message' => 'Vous devez avoir un profil prestataire',
            ], 422);
        }

        $query = Devis::with(['couple:id,name,prenom,email,ville', 'formule'])
            ->where('prestataire_id', $user->prestataire->id);

        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }

        $devis = $query->orderBy('created_at', 'desc')->paginate(20);

        return response()->json($devis);
    }

    // ============================================
    // PUT /api/devis/{id}/repondre
    // Le prestataire répond à une demande de devis
    // ============================================
    public function repondre(RepondreDevisRequest $request, int $id): JsonResponse
    {
        $user = $request->user();
        $devis = Devis::with('prestataire')->find($id);

        if (! $devis) {
            return response()->json([
                'message' => 'Devis introuvable',
            ], 404);
        }

        // Vérifier que le user est bien le prestataire concerné
        if ($devis->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez répondre qu\'aux demandes qui vous sont adressées',
            ], 403);
        }

        // Vérifier que le devis est encore en attente
        if ($devis->statut !== 'en_attente') {
            return response()->json([
                'message' => 'Ce devis a déjà été traité',
            ], 422);
        }

        $donnees = $request->validated();

        $devis->update([
            'montant_propose' => $donnees['montant_propose'],
            'reponse_prestataire' => $donnees['reponse_prestataire'],
            'statut' => 'repondu',
            'date_reponse' => now(),
        ]);

        return response()->json([
            'message' => 'Réponse envoyée au couple',
            'devis' => $devis->fresh()->load(['couple:id,name,prenom', 'formule']),
        ]);
    }

    // ============================================
    // PUT /api/devis/{id}/accepter
    // Le couple accepte la réponse du prestataire
    // → Crée automatiquement une disponibilité 'reserve' pour bloquer la date
    // ============================================
    public function accepter(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $devis = Devis::find($id);

        if (! $devis) {
            return response()->json([
                'message' => 'Devis introuvable',
            ], 404);
        }

        // Vérifier que le user est bien le couple qui a fait la demande
        if ($devis->couple_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez accepter que vos propres demandes',
            ], 403);
        }

        // Le devis doit avoir reçu une réponse pour pouvoir être accepté
        if ($devis->statut !== 'repondu') {
            return response()->json([
                'message' => 'Ce devis ne peut pas être accepté dans son état actuel',
            ], 422);
        }

        // Transaction : on accepte le devis ET on bloque la date du prestataire
        DB::transaction(function () use ($devis) {
            // Mettre à jour le devis
            $devis->update(['statut' => 'accepte']);

            // Bloquer la date dans le calendrier du prestataire
            // updateOrCreate : si la date existe déjà, on l'écrase ; sinon on crée
            Disponibilite::updateOrCreate(
                [
                    'prestataire_id' => $devis->prestataire_id,
                    'date' => $devis->date_evenement,
                ],
                [
                    'statut' => 'reserve',
                    'devis_id' => $devis->id,
                ]
            );
        });

        return response()->json([
            'message' => 'Devis accepté. La date est maintenant réservée.',
            'devis' => $devis->fresh()->load(['prestataire', 'formule']),
        ]);
    }

    // ============================================
    // PUT /api/devis/{id}/refuser
    // Le couple refuse la réponse du prestataire
    // ============================================
    public function refuser(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $devis = Devis::find($id);

        if (! $devis) {
            return response()->json([
                'message' => 'Devis introuvable',
            ], 404);
        }

        if ($devis->couple_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez refuser que vos propres demandes',
            ], 403);
        }

        if ($devis->statut !== 'repondu') {
            return response()->json([
                'message' => 'Ce devis ne peut pas être refusé dans son état actuel',
            ], 422);
        }

        $devis->update(['statut' => 'refuse']);

        return response()->json([
            'message' => 'Devis refusé',
            'devis' => $devis->fresh(),
        ]);
    }

    // ============================================
    // GET /api/devis/{id}
    // Détails d'un devis (accessible au couple ET au prestataire concernés)
    // ============================================
    public function show(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $devis = Devis::with([
            'couple:id,name,prenom,email,telephone',
            'prestataire',
            'formule',
        ])->find($id);

        if (! $devis) {
            return response()->json([
                'message' => 'Devis introuvable',
            ], 404);
        }

        // Le devis n'est accessible qu'au couple qui l'a fait OU au prestataire visé
        $estCouple = $devis->couple_id === $user->id;
        $estPrestataire = $user->prestataire && $devis->prestataire_id === $user->prestataire->id;

        if (! $estCouple && ! $estPrestataire) {
            return response()->json([
                'message' => 'Accès refusé',
            ], 403);
        }

        return response()->json([
            'devis' => $devis,
        ]);
    }
}