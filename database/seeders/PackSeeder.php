<?php

namespace Database\Seeders;

use App\Models\Pack;
use App\Models\PackItem;
use Illuminate\Database\Seeder;

class PackSeeder extends Seeder
{
    public function run(): void
    {
        // ============================================
        // 3 PACKS PROPOSÉS PAR LA PLATEFORME
        // Chaque pack contient plusieurs items (composition)
        // ============================================

        // ============================================
        // PACK 1 — ESSENTIEL
        // ============================================
        $essentiel = Pack::create([
            'nom' => 'Essentiel',
            'description' => 'L\'essentiel pour une belle soirée. Idéal pour 100–200 invités.',
            'type' => 'essentiel',
            'reduction_pct' => 13,
            'prix_min' => 30000,
            'prix_max' => 60000,
            'nb_invites_min' => 80,
            'nb_invites_max' => 200,
            'populaire' => false,
            'ordre_affichage' => 1,
        ]);

        PackItem::create([
            'pack_id' => $essentiel->id,
            'type_prestataire' => 'salle',
            'description' => 'Salle sélectionnée par MarocWedding',
        ]);
        PackItem::create([
            'pack_id' => $essentiel->id,
            'type_prestataire' => 'traiteur',
            'description' => 'Traiteur — menu traditionnel 3 services',
        ]);

        // ============================================
        // PACK 2 — CONFORT (le plus choisi)
        // ============================================
        $confort = Pack::create([
            'nom' => 'Confort',
            'description' => 'La combinaison la plus équilibrée. Idéal pour 150–300 invités.',
            'type' => 'confort',
            'reduction_pct' => 19,
            'prix_min' => 55000,
            'prix_max' => 100000,
            'nb_invites_min' => 150,
            'nb_invites_max' => 300,
            'populaire' => true,
            'ordre_affichage' => 2,
        ]);

        PackItem::create([
            'pack_id' => $confort->id,
            'type_prestataire' => 'salle',
            'description' => 'Salle sélectionnée par MarocWedding',
        ]);
        PackItem::create([
            'pack_id' => $confort->id,
            'type_prestataire' => 'traiteur',
            'description' => 'Traiteur — menu 4 services',
        ]);
        PackItem::create([
            'pack_id' => $confort->id,
            'type_prestataire' => 'photographe',
            'description' => 'Photographe (6h de reportage)',
        ]);
        PackItem::create([
            'pack_id' => $confort->id,
            'type_prestataire' => 'dj',
            'description' => 'DJ + sonorisation pro',
        ]);

        // ============================================
        // PACK 3 — PREMIUM
        // ============================================
        $premium = Pack::create([
            'nom' => 'Premium',
            'description' => 'L\'expérience complète, rien à gérer. Jusqu\'à 400 invités.',
            'type' => 'premium',
            'reduction_pct' => 22,
            'prix_min' => 80000,
            'prix_max' => 150000,
            'nb_invites_min' => 200,
            'nb_invites_max' => 400,
            'populaire' => false,
            'ordre_affichage' => 3,
        ]);

        PackItem::create([
            'pack_id' => $premium->id,
            'type_prestataire' => 'salle',
            'description' => 'Salle premium (Palmeraie / Agafay)',
        ]);
        PackItem::create([
            'pack_id' => $premium->id,
            'type_prestataire' => 'traiteur',
            'description' => 'Traiteur — menu 5 services',
        ]);
        PackItem::create([
            'pack_id' => $premium->id,
            'type_prestataire' => 'photographe',
            'description' => 'Photographe + vidéaste',
        ]);
        PackItem::create([
            'pack_id' => $premium->id,
            'type_prestataire' => 'dj',
            'description' => 'DJ, éclairage, décoration florale',
        ]);
        PackItem::create([
            'pack_id' => $premium->id,
            'type_prestataire' => 'voiture',
            'description' => 'Voitures des mariés',
        ]);
    }
}