<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ConversationIA;
use App\Models\Devis;
use App\Models\Prestataire;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AdminController extends Controller
{
    // ============================================
    // GET /api/admin/stats
    // Statistiques globales de la plateforme
    // ============================================
    public function stats(): JsonResponse
    {
        return response()->json([
            'nb_couples' => User::where('role', 'couple')->count(),
            'nb_prestataires' => User::where('role', 'prestataire')->count(),
            'nb_prestataires_verifies' => Prestataire::where('statut_verifie', true)->count(),
            'nb_prestataires_en_attente' => Prestataire::where('statut_verifie', false)->count(),
            'nb_devis_total' => Devis::count(),
            'nb_devis_acceptes' => Devis::where('statut', 'accepte')->count(),
            'nb_conversations_ia' => ConversationIA::distinct('session_id')->count('session_id'),
        ]);
    }

    // ============================================
    // GET /api/admin/prestataires/en-attente
    // Liste des prestataires non encore valides
    // ============================================
    public function prestatairesEnAttente(): JsonResponse
    {
        $prestataires = Prestataire::with('user')
            ->where('statut_verifie', false)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'prestataires' => $prestataires,
        ]);
    }

    // ============================================
    // PUT /api/admin/prestataires/{id}/valider
    // Marque un prestataire comme vérifié
    // ============================================
    public function validerPrestataire(int $id): JsonResponse
    {
        $prestataire = Prestataire::find($id);

        if (! $prestataire) {
            return response()->json([
                'message' => 'Prestataire introuvable',
            ], 404);
        }

        $prestataire->update(['statut_verifie' => true]);

        return response()->json([
            'message' => 'Prestataire valide avec succes',
            'prestataire' => $prestataire->load('user'),
        ]);
    }

    // ============================================
    // GET /api/admin/utilisateurs
    // Liste de tous les utilisateurs (paginee)
    // ============================================
    public function utilisateurs(): JsonResponse
    {
        $users = User::orderBy('created_at', 'desc')->paginate(20);

        return response()->json($users);
    }
}