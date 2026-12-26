<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AvisController;
use App\Http\Controllers\Api\DevisController;
use App\Http\Controllers\Api\DisponibiliteController;
use App\Http\Controllers\Api\FavoriController;
use App\Http\Controllers\Api\FormuleController;
use App\Http\Controllers\Api\IAController;
use App\Http\Controllers\Api\PackController;
use App\Http\Controllers\Api\SalleController;
use App\Http\Controllers\Api\TraiteurController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\PhotoController;

// ============================================
// ROUTES PUBLIQUES (pas besoin d'être connecté)
// ============================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Salles : consultation publique
Route::get('/salles', [SalleController::class, 'index']);
Route::get('/salles/{id}', [SalleController::class, 'show'])->whereNumber('id');

// Traiteurs : consultation publique
Route::get('/traiteurs', [TraiteurController::class, 'index']);
Route::get('/traiteurs/{id}', [TraiteurController::class, 'show'])->whereNumber('id');

// Packs : consultation publique
Route::get('/packs', [PackController::class, 'index']);
Route::get('/packs/{id}', [PackController::class, 'show'])->whereNumber('id');

// IA / Chatbot WeddingBot : accessible aux visiteurs ET aux utilisateurs connectés
// (les visiteurs anonymes ont leur conversation sauvegardée avec user_id = null)
Route::post('/ia/chat', [IAController::class, 'chat']);
Route::get('/ia/conversations/{sessionId}', [IAController::class, 'getConversation']);

// Avis et calendrier d'un prestataire : consultation publique
Route::get('/prestataires/{id}/avis', [AvisController::class, 'indexParPrestataire'])->whereNumber('id');
Route::get('/prestataires/{id}/photos', [PhotoController::class, 'indexParPrestataire'])->whereNumber('id');
Route::get('/prestataires/{id}/disponibilites', [DisponibiliteController::class, 'indexParPrestataire'])->whereNumber('id');

// ============================================
// ROUTES PROTÉGÉES (token Sanctum requis)
// ============================================
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // ============================================
    // ROUTES RÉSERVÉES AUX COUPLES
    // ============================================
    Route::middleware('couple')->group(function () {
        Route::get('/devis/mes-demandes', [DevisController::class, 'mesDemandes']);
        Route::post('/devis', [DevisController::class, 'store']);
        Route::put('/devis/{id}/accepter', [DevisController::class, 'accepter'])->whereNumber('id');
        Route::put('/devis/{id}/refuser', [DevisController::class, 'refuser'])->whereNumber('id');

        Route::get('/favoris', [FavoriController::class, 'index']);
        Route::post('/favoris', [FavoriController::class, 'store']);
        Route::delete('/favoris/{prestataireId}', [FavoriController::class, 'destroy'])->whereNumber('prestataireId');

        Route::post('/avis', [AvisController::class, 'store']);
    });

    // ============================================
    // ROUTES RÉSERVÉES AUX PRESTATAIRES
    // ============================================
    Route::middleware('prestataire')->group(function () {
        Route::get('/devis/recus', [DevisController::class, 'recus']);
        Route::put('/devis/{id}/repondre', [DevisController::class, 'repondre'])->whereNumber('id');

        // Route pour récupérer ses propres salles
        Route::get('/salles/mes-salles', [SalleController::class, 'mesSalles']);

        Route::post('/salles', [SalleController::class, 'store']);
        Route::put('/salles/{id}', [SalleController::class, 'update'])->whereNumber('id');
        Route::delete('/salles/{id}', [SalleController::class, 'destroy'])->whereNumber('id');

        // Routes photos (prestataire uniquement)
        Route::post('/prestataires/{id}/photos', [PhotoController::class, 'store'])->whereNumber('id');
        Route::delete('/photos/{id}', [PhotoController::class, 'destroy'])->whereNumber('id');

        // Route pour récupérer son propre traiteur
        Route::get('/traiteurs/mon-traiteur', [TraiteurController::class, 'monTraiteur']);

        Route::post('/traiteurs', [TraiteurController::class, 'store']);
        Route::put('/traiteurs/{id}', [TraiteurController::class, 'update'])->whereNumber('id');
        Route::delete('/traiteurs/{id}', [TraiteurController::class, 'destroy'])->whereNumber('id');

        Route::post('/traiteurs/{traiteurId}/formules', [FormuleController::class, 'store'])->whereNumber('traiteurId');
        Route::put('/formules/{id}', [FormuleController::class, 'update'])->whereNumber('id');
        Route::delete('/formules/{id}', [FormuleController::class, 'destroy'])->whereNumber('id');

        Route::post('/disponibilites', [DisponibiliteController::class, 'store']);
        Route::delete('/disponibilites/{id}', [DisponibiliteController::class, 'destroy'])->whereNumber('id');

        Route::post('/avis/{id}/repondre', [AvisController::class, 'repondre'])->whereNumber('id');
    });

    // Route détail devis (accessible aux deux rôles)
    Route::get('/devis/{id}', [DevisController::class, 'show'])->whereNumber('id');
});

// ============================================
// ROUTES ADMIN (réservées aux administrateurs)
// ============================================
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/stats', [AdminController::class, 'stats']);
    Route::get('/prestataires/en-attente', [AdminController::class, 'prestatairesEnAttente']);
    Route::put('/prestataires/{id}/valider', [AdminController::class, 'validerPrestataire'])->whereNumber('id');
    Route::get('/utilisateurs', [AdminController::class, 'utilisateurs']);
});