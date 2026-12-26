<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\LoginRequest;
use App\Http\Requests\Api\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // ============================================
    // POST /api/register
    // Inscrit un nouvel utilisateur
    // ============================================
    public function register(RegisterRequest $request): JsonResponse
    {
        // Données validées
        $donnees = $request->validated();

        // Hash du mot de passe
        $donnees['password'] = Hash::make($donnees['password']);

        // Création utilisateur
        $user = User::create($donnees);

        // Génération token Sanctum
        $token = $user->createToken('auth_token')->plainTextToken;

        // Réponse
        return response()->json([
            'message' => 'Inscription réussie',
            'user' => $user,
            'token' => $token,
            'token_type' => 'Bearer',
        ], 201);
    }

    // ============================================
    // POST /api/login
    // Connecte un utilisateur existant
    // ============================================
    public function login(LoginRequest $request): JsonResponse
    {
        $donnees = $request->validated();

        // Recherche utilisateur
        $user = User::where('email', $donnees['email'])->first();

        // Vérification mot de passe
        if (! $user || ! Hash::check($donnees['password'], $user->password)) {
            return response()->json([
                'message' => 'Identifiants incorrects',
            ], 401);
        }

        // Création token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'user' => $user,
            'token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    // ============================================
    // POST /api/logout
    // Déconnecte l'utilisateur
    // ============================================
    public function logout(Request $request): JsonResponse
    {
        // Supprime uniquement le token actuel
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie',
        ]);
    }

    // ============================================
    // GET /api/me
    // Retourne les infos de l'utilisateur connecté
    // ============================================
    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'user' => $request->user()->load('prestataire'),
        ]);
    }
}