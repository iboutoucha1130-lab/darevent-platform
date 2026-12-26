<?php

use Illuminate\Support\Facades\Route;

// ============================================
// TOUTES LES ROUTES NON-API VONT VERS REACT
//
// Le pattern '{any?}' attrape toutes les URLs (/, /salles, /dashboard, etc.)
// et renvoie le même fichier welcome.blade.php.
// React Router prend ensuite le relais côté navigateur pour afficher
// la bonne page selon l'URL.
// ============================================

Route::get('/{any?}', function () {
    return view('welcome');
})->where('any', '^(?!api|storage).*$');