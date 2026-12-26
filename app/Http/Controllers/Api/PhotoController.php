<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Photo;
use App\Models\Prestataire;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PhotoController extends Controller
{
    // ============================================
    // GET /api/prestataires/{id}/photos
    // Liste les photos d'un prestataire (public)
    // ============================================
    public function indexParPrestataire(int $prestataireId): JsonResponse
    {
        $prestataire = Prestataire::find($prestataireId);

        if (! $prestataire) {
            return response()->json(['message' => 'Prestataire introuvable'], 404);
        }

        $photos = Photo::where('prestataire_id', $prestataireId)
            ->orderBy('ordre')
            ->orderBy('id')
            ->get();

        // Transformer chaque photo pour exposer une URL absolue
        // utilisable directement dans une balise <img src="...">
        $photos->transform(function ($photo) {
            return [
                'id' => $photo->id,
                'prestataire_id' => $photo->prestataire_id,
                'url' => $photo->urlPublique(),
                'alt' => $photo->legende ?? '',
                'ordre' => $photo->ordre,
                'type' => $photo->type,
            ];
        });

        return response()->json([
            'photos' => $photos,
        ]);
    }

    // ============================================
    // POST /api/prestataires/{id}/photos
    // Uploader une photo (uniquement le propriétaire)
    // ============================================
    public function store(Request $request, int $prestataireId): JsonResponse
    {
        $user = $request->user();
        $prestataire = Prestataire::find($prestataireId);

        if (! $prestataire) {
            return response()->json(['message' => 'Prestataire introuvable'], 404);
        }

        // Vérification que l'utilisateur est bien le propriétaire
        if ($prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez ajouter des photos qu\'a votre propre profil',
            ], 403);
        }

        // Validation
        $request->validate([
            'photo' => 'required|image|mimes:jpg,jpeg,png|max:5120', // 5 Mo
            'alt' => 'nullable|string|max:255',
        ]);

        // Nom de fichier unique pour éviter les collisions
        $fichier = $request->file('photo');
        $extension = $fichier->getClientOriginalExtension();
        $nomFichier = Str::random(40) . '.' . $extension;

        // Stockage dans storage/app/public/photos/prestataires/{id}/
        $cheminRelatif = "photos/prestataires/{$prestataireId}/{$nomFichier}";
        Storage::disk('public')->put($cheminRelatif, file_get_contents($fichier));

        // Ordre d'affichage : ajouter à la fin
        $ordreMax = Photo::where('prestataire_id', $prestataireId)->max('ordre');
        $ordre = $ordreMax ? $ordreMax + 1 : 1;

        // Création de l'entrée en base
        $photo = Photo::create([
            'prestataire_id' => $prestataireId,
            'chemin' => $cheminRelatif,
            'legende' => $request->alt ?? '',
            'ordre' => $ordre,
            'type' => 'galerie',
        ]);

        return response()->json([
            'message' => 'Photo ajoutee avec succes',
            'photo' => [
                'id' => $photo->id,
                'prestataire_id' => $photo->prestataire_id,
                'url' => $photo->urlPublique(),
                'alt' => $photo->legende,
                'ordre' => $photo->ordre,
            ],
        ], 201);
    }

    // ============================================
    // DELETE /api/photos/{id}
    // Supprimer une photo (uniquement le propriétaire)
    // ============================================
    public function destroy(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $photo = Photo::with('prestataire')->find($id);

        if (! $photo) {
            return response()->json(['message' => 'Photo introuvable'], 404);
        }

        if ($photo->prestataire->user_id !== $user->id) {
            return response()->json([
                'message' => 'Vous ne pouvez supprimer que vos propres photos',
            ], 403);
        }

        // Supprimer le fichier physique du disque
        Storage::disk('public')->delete($photo->chemin);

        // Supprimer l'entrée en base
        $photo->delete();

        return response()->json(['message' => 'Photo supprimee']);
    }
}