<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePrestataireRole
{
    /**
     * Vérifie que l'utilisateur connecté a le rôle 'prestataire'.
     * Si oui, la requête continue. Sinon, on renvoie une erreur 403.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Cas 1 : pas connecté du tout
        if (! $user) {
            return response()->json([
                'message' => 'Authentification requise',
            ], 401);
        }

        // Cas 2 : connecté mais mauvais rôle
        if ($user->role !== 'prestataire') {
            return response()->json([
                'message' => 'Accès réservé aux prestataires',
            ], 403);
        }

        // Tout est bon, on laisse passer
        return $next($request);
    }
}