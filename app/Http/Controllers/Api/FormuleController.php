<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreFormuleRequest;
use App\Http\Requests\Api\UpdateFormuleRequest;
use App\Models\Formule;
use App\Models\Traiteur;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FormuleController extends Controller
{
    // ============================================
    // POST /api/traiteurs/{traiteurId}/formules
    // Ajouter une formule à un traiteur
    // (uniquement le propriétaire du traiteur)
    // ============================================
    public function store(StoreFormuleRequest $request, int $traiteurId): JsonResponse
    {
        $user = $request->user();
        $traiteur = Traiteur::with('prestataire')->find($traiteurId);

        if (! $traiteur) {
            return response()->json([
                'message' => 'Traiteur introuvable',
            ], 404);
        }

        // Vérifier que le user est bien le propriétaire du traiteur
        if ($traiteur->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez ajouter des formules qu\'à votre propre traiteur',
            ], 403);
        }

        $donnees = $request->validated();
        $donnees['traiteur_id'] = $traiteur->id;

        // Valeurs par défaut
        $donnees['ordre_affichage'] = $donnees['ordre_affichage'] ?? 0;
        $donnees['actif'] = $donnees['actif'] ?? true;

        $formule = Formule::create($donnees);

        return response()->json([
            'message' => 'Formule créée avec succès',
            'formule' => $formule,
        ], 201);
    }

    // ============================================
    // PUT /api/formules/{id}
    // Modifier une formule
    // (uniquement le propriétaire du traiteur parent)
    // ============================================
    public function update(UpdateFormuleRequest $request, int $id): JsonResponse
    {
        $user = $request->user();
        $formule = Formule::with('traiteur.prestataire')->find($id);

        if (! $formule) {
            return response()->json([
                'message' => 'Formule introuvable',
            ], 404);
        }

        // Vérifier que le user est bien le propriétaire (via traiteur → prestataire → user)
        if ($formule->traiteur->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez modifier que les formules de votre traiteur',
            ], 403);
        }

        $formule->update($request->validated());

        return response()->json([
            'message' => 'Formule mise à jour',
            'formule' => $formule->fresh(),
        ]);
    }

    // ============================================
    // DELETE /api/formules/{id}
    // Supprimer une formule
    // (uniquement le propriétaire du traiteur parent)
    // ============================================
    public function destroy(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $formule = Formule::with('traiteur.prestataire')->find($id);

        if (! $formule) {
            return response()->json([
                'message' => 'Formule introuvable',
            ], 404);
        }

        if ($formule->traiteur->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez supprimer que les formules de votre traiteur',
            ], 403);
        }

        $formule->delete();

        return response()->json([
            'message' => 'Formule supprimée',
        ]);
    }
}