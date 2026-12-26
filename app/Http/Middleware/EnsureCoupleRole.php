<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureCoupleRole
{
    /**
     * Vérifie que l'utilisateur connecté a le rôle 'couple'.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user) {
            return response()->json([
                'message' => 'Authentification requise',
            ], 401);
        }

        if ($user->role !== 'couple') {
            return response()->json([
                'message' => 'Accès réservé aux couples',
            ], 403);
        }

        return $next($request);
    }
}