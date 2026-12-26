<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pack;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PackController extends Controller
{
    // ============================================
    // GET /api/packs
    // Liste tous les packs avec leur composition
    // Filtres optionnels :
    // - ?type=confort
    // - ?budget=80000 (cherche les packs dans cette tranche)
    // - ?nb_invites=200 (cherche les packs adaptés à ce nombre)
    // ============================================
    public function index(Request $request): JsonResponse
    {
        $query = Pack::with('items');

        // Filtre par type
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        // Filtre par budget : cherche les packs dont la tranche contient ce budget
        if ($request->filled('budget')) {
            $budget = $request->budget;
            $query->where('prix_min', '<=', $budget)
                  ->where('prix_max', '>=', $budget);
        }

        // Filtre par nombre d'invités
        if ($request->filled('nb_invites')) {
            $nb = $request->nb_invites;
            $query->where('nb_invites_min', '<=', $nb)
                  ->where('nb_invites_max', '>=', $nb);
        }

        // Tri par ordre d'affichage défini dans le seeder
        $packs = $query->orderBy('ordre_affichage')->get();

        return response()->json([
            'packs' => $packs,
        ]);
    }

    // ============================================
    // GET /api/packs/{id}
    // Détails d'un pack précis avec sa composition complète
    // ============================================
    public function show(int $id): JsonResponse
    {
        $pack = Pack::with('items.prestataire')->find($id);

        if (! $pack) {
            return response()->json([
                'message' => 'Pack introuvable',
            ], 404);
        }

        return response()->json([
            'pack' => $pack,
        ]);
    }
}