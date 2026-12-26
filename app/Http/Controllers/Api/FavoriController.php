<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favori;
use App\Models\Prestataire;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FavoriController extends Controller
{
    // ============================================
    // GET /api/favoris
    // Liste les favoris du couple connecté
    // Charge les prestataires complets avec leur salle/traiteur
    // ============================================
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        // On charge les favoris avec le prestataire associé
        // ET la salle ou le traiteur lié au prestataire (selon son type)
        $favoris = Favori::with([
            'prestataire.salle',
            'prestataire.traiteur',
            'prestataire.photos',
        ])
        ->where('couple_id', $user->id)
        ->orderBy('created_at', 'desc')
        ->get();

        return response()->json([
            'favoris' => $favoris,
        ]);
    }

    // ============================================
    // POST /api/favoris
    // Ajouter un prestataire aux favoris
    // Body attendu : { "prestataire_id": 1 }
    // ============================================
    public function store(Request $request): JsonResponse
    {
        // Validation simple inline (pas besoin de Form Request pour 1 champ)
        $donnees = $request->validate([
            'prestataire_id' => ['required', 'integer', 'exists:prestataires,id'],
        ], [
            'prestataire_id.required' => 'L\'identifiant du prestataire est obligatoire.',
            'prestataire_id.exists' => 'Ce prestataire n\'existe pas.',
        ]);

        $user = $request->user();

        // Vérifier que le favori n'existe pas déjà
        $existant = Favori::where('couple_id', $user->id)
            ->where('prestataire_id', $donnees['prestataire_id'])
            ->first();

        if ($existant) {
            return response()->json([
                'message' => 'Ce prestataire est déjà dans vos favoris',
            ], 422);
        }

        // Créer le favori
        $favori = Favori::create([
            'couple_id' => $user->id,
            'prestataire_id' => $donnees['prestataire_id'],
            'created_at' => now(),
        ]);

        return response()->json([
            'message' => 'Ajouté aux favoris',
            'favori' => $favori->load('prestataire'),
        ], 201);
    }

    // ============================================
    // DELETE /api/favoris/{prestataireId}
    // Retirer un prestataire des favoris du couple connecté
    // (on cible par prestataire_id, pas par favori_id, c'est plus pratique côté frontend)
    // ============================================
    public function destroy(Request $request, int $prestataireId): JsonResponse
    {
        $user = $request->user();

        $favori = Favori::where('couple_id', $user->id)
            ->where('prestataire_id', $prestataireId)
            ->first();

        if (! $favori) {
            return response()->json([
                'message' => 'Ce favori n\'existe pas',
            ], 404);
        }

        $favori->delete();

        return response()->json([
            'message' => 'Retiré des favoris',
        ]);
    }
}