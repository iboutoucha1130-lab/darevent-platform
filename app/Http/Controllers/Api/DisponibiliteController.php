<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreDisponibiliteRequest;
use App\Models\Disponibilite;
use App\Models\Prestataire;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DisponibiliteController extends Controller
{
    // ============================================
    // GET /api/prestataires/{id}/disponibilites
    // Calendrier public d'un prestataire
    // Filtres optionnels : ?mois=2026-06 (format YYYY-MM)
    //                     ?date_debut=2026-06-01&date_fin=2026-06-30
    // ============================================
    public function indexParPrestataire(Request $request, int $prestataireId): JsonResponse
    {
        $prestataire = Prestataire::find($prestataireId);

        if (! $prestataire || ! $prestataire->statut_verifie) {
            return response()->json([
                'message' => 'Prestataire introuvable',
            ], 404);
        }

        $query = Disponibilite::where('prestataire_id', $prestataireId);

        // Filtre par mois (le plus pratique pour le calendrier)
        if ($request->filled('mois')) {
            // Ex: "2026-06" => date_debut "2026-06-01", date_fin "2026-06-30"
            try {
                $debut = \Carbon\Carbon::parse($request->mois . '-01')->startOfMonth();
                $fin = $debut->copy()->endOfMonth();
                $query->whereBetween('date', [$debut, $fin]);
            } catch (\Exception $e) {
                return response()->json([
                    'message' => 'Format de mois invalide. Utilisez YYYY-MM (ex: 2026-06).',
                ], 422);
            }
        }

        // Filtre par plage de dates explicite
        if ($request->filled('date_debut') && $request->filled('date_fin')) {
            $query->whereBetween('date', [$request->date_debut, $request->date_fin]);
        }

        $disponibilites = $query->orderBy('date')->get();

        return response()->json([
            'disponibilites' => $disponibilites,
        ]);
    }

    // ============================================
    // POST /api/disponibilites
    // Le prestataire bloque ou libère une date dans son calendrier
    // Si la date existe déjà : on la met à jour (toggle)
    // Si elle n'existe pas : on la crée
    // Refus si la date est déjà 'reserve' (lié à un devis accepté)
    // ============================================
    public function store(StoreDisponibiliteRequest $request): JsonResponse
    {
        $user = $request->user();

        // Le user doit avoir un profil prestataire
        if (! $user->prestataire) {
            return response()->json([
                'message' => 'Vous devez avoir un profil prestataire pour gérer un calendrier',
            ], 422);
        }

        $donnees = $request->validated();

        // Chercher si une entrée existe déjà pour cette date
        $existant = Disponibilite::where('prestataire_id', $user->prestataire->id)
            ->where('date', $donnees['date'])
            ->first();

        if ($existant) {
            // Si déjà réservé par un devis accepté, on refuse la modification
            if ($existant->statut === 'reserve') {
                return response()->json([
                    'message' => 'Cette date est déjà réservée par un client. Gérez-la depuis vos demandes de devis.',
                ], 422);
            }

            // Sinon on met à jour
            $existant->update([
                'statut' => $donnees['statut'],
                'note' => $donnees['note'] ?? $existant->note,
            ]);

            return response()->json([
                'message' => 'Disponibilité mise à jour',
                'disponibilite' => $existant->fresh(),
            ]);
        }

        // Création
        $disponibilite = Disponibilite::create([
            'prestataire_id' => $user->prestataire->id,
            'date' => $donnees['date'],
            'statut' => $donnees['statut'],
            'note' => $donnees['note'] ?? null,
        ]);

        return response()->json([
            'message' => 'Disponibilité créée',
            'disponibilite' => $disponibilite,
        ], 201);
    }

    // ============================================
    // DELETE /api/disponibilites/{id}
    // Supprimer une entrée du calendrier
    // (la date redevient "libre par défaut" — sans entrée explicite)
    // ============================================
    public function destroy(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $disponibilite = Disponibilite::find($id);

        if (! $disponibilite) {
            return response()->json([
                'message' => 'Disponibilité introuvable',
            ], 404);
        }

        // Vérifier que le user est le propriétaire (via prestataire_id)
        if (! $user->prestataire || $disponibilite->prestataire_id !== $user->prestataire->id) {
            return response()->json([
                'message' => 'Vous ne pouvez supprimer que vos propres disponibilités',
            ], 403);
        }

        // Refus si réservé
        if ($disponibilite->statut === 'reserve') {
            return response()->json([
                'message' => 'Cette date est réservée par un client. Vous ne pouvez pas la supprimer manuellement.',
            ], 422);
        }

        $disponibilite->delete();

        return response()->json([
            'message' => 'Disponibilité supprimée',
        ]);
    }
}