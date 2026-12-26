<?php

namespace Database\Seeders;

use App\Models\Formule;
use App\Models\Prestataire;
use App\Models\Traiteur;
use Illuminate\Database\Seeder;

class FormuleSeeder extends Seeder
{
    public function run(): void
    {
        // ============================================
        // FORMULES POUR CHAQUE TRAITEUR
        // On retrouve les traiteurs créés dans PrestataireTraiteurSeeder
        // via leur nom d'établissement
        // ============================================

        // ============================================
        // 1. DAR ZITOUN — 4 formules
        // ============================================
        $darZitoun = $this->getTraiteurParNom('Traiteur Dar Zitoun');

        Formule::create([
            'traiteur_id' => $darZitoun->id,
            'nom' => 'Cocktail de bienvenue',
            'description' => 'Apéritif en libre-service avec petits fours chauds et froids, jus frais et pâtisseries marocaines.',
            'prix_par_personne' => 80,
            'type' => 'cocktail',
            'contenu' => [
                'Jus frais (orange, avocat, amande)',
                'Petits fours salés chauds',
                'Briouates au fromage et au thon',
                'Cornes de gazelle, ghribias',
                'Mini-pastillas aux fruits de mer',
                'Café, thé à la menthe',
            ],
            'duree_minutes' => 90,
            'min_personnes' => 80,
            'ordre_affichage' => 1,
        ]);

        Formule::create([
            'traiteur_id' => $darZitoun->id,
            'nom' => 'Dîner traditionnel',
            'description' => 'Menu complet en 4 services, servi à table. Cuisine marocaine signature de notre chef.',
            'prix_par_personne' => 280,
            'type' => 'diner_traditionnel',
            'contenu' => [
                'Harira traditionnelle ou soupe du jour',
                'Pastilla au poulet et aux amandes',
                'Tajine d\'agneau aux pruneaux OU poulet au citron confit',
                'Couscous royal aux sept légumes',
                'Plateau de pâtisseries orientales',
                'Fruits de saison, thé à la menthe',
            ],
            'duree_minutes' => 150,
            'min_personnes' => 100,
            'ordre_affichage' => 2,
        ]);

        Formule::create([
            'traiteur_id' => $darZitoun->id,
            'nom' => 'Menu gastronomique',
            'description' => '5 services raffinés, service à table synchronisé, présentation signature.',
            'prix_par_personne' => 450,
            'type' => 'gastronomique',
            'contenu' => [
                'Amuse-bouche du chef',
                'Entrée froide : tartare de daurade ou salade de homard',
                'Pastilla fine au pigeon',
                'Agneau méchoui ou filet de bœuf sauce chermoula',
                'Plateau de desserts composé',
                'Mignardises, café, thé',
            ],
            'duree_minutes' => 180,
            'min_personnes' => 150,
            'ordre_affichage' => 3,
        ]);

        Formule::create([
            'traiteur_id' => $darZitoun->id,
            'nom' => 'Buffet complet',
            'description' => 'Buffet en libre-service avec 3 plats chauds, 5 salades et un stand dessert.',
            'prix_par_personne' => 220,
            'type' => 'buffet',
            'contenu' => [
                '3 plats chauds au choix (tajine, couscous, grillades)',
                '5 salades marocaines froides',
                'Stand pastillas et briouates',
                'Buffet pâtisseries orientales',
                'Fontaine de jus frais',
                'Service café / thé en continu',
            ],
            'duree_minutes' => 120,
            'min_personnes' => 120,
            'ordre_affichage' => 4,
        ]);

        // ============================================
        // 2. SAVEURS DU PALAIS — 3 formules
        // ============================================
        $palais = $this->getTraiteurParNom('Saveurs du Palais');

        Formule::create([
            'traiteur_id' => $palais->id,
            'nom' => 'Cocktail signature',
            'description' => 'Cocktail dînatoire moderne avec création du chef, présentation gastronomique.',
            'prix_par_personne' => 180,
            'type' => 'cocktail',
            'contenu' => [
                'Mini-burgers d\'agneau',
                'Cuillères apéritives signature',
                'Verrines créatives',
                'Pâtisseries fines',
                'Mocktails élaborés',
            ],
            'duree_minutes' => 120,
            'min_personnes' => 100,
            'ordre_affichage' => 1,
        ]);

        Formule::create([
            'traiteur_id' => $palais->id,
            'nom' => 'Dîner moderne 4 services',
            'description' => 'Cuisine marocaine revisitée, dressage à l\'assiette, sélection raffinée.',
            'prix_par_personne' => 380,
            'type' => 'diner_traditionnel',
            'contenu' => [
                'Velouté du chef de saison',
                'Pastilla revisitée',
                'Tajine au choix avec accompagnement gastronomique',
                'Trilogie de desserts',
                'Café gourmand',
            ],
            'duree_minutes' => 180,
            'min_personnes' => 100,
            'ordre_affichage' => 2,
        ]);

        Formule::create([
            'traiteur_id' => $palais->id,
            'nom' => 'Expérience gastronomique',
            'description' => 'Menu dégustation 6 services, accord mets, service synchronisé professionnel.',
            'prix_par_personne' => 580,
            'type' => 'gastronomique',
            'contenu' => [
                'Mise en bouche',
                'Entrée chaude signature',
                'Poisson noble de Méditerranée',
                'Viande noble (agneau ou bœuf premium)',
                'Pré-dessert rafraîchissant',
                'Dessert composé',
                'Mignardises',
            ],
            'duree_minutes' => 210,
            'min_personnes' => 150,
            'ordre_affichage' => 3,
        ]);

        // ============================================
        // 3. LA TABLE BERBÈRE — 3 formules
        // ============================================
        $berbere = $this->getTraiteurParNom('La Table Berbère');

        Formule::create([
            'traiteur_id' => $berbere->id,
            'nom' => 'Méchoui traditionnel',
            'description' => 'Notre spécialité : agneau entier rôti à la broche, servi avec garnitures berbères.',
            'prix_par_personne' => 320,
            'type' => 'diner_traditionnel',
            'contenu' => [
                'Tapas berbères (zaalouk, taktouka)',
                'Méchoui agneau entier (à la broche)',
                'Couscous berbère aux 7 légumes',
                'Pain maison cuit au feu de bois',
                'Pastèque, pâtisseries, thé',
            ],
            'duree_minutes' => 180,
            'min_personnes' => 120,
            'ordre_affichage' => 1,
        ]);

        Formule::create([
            'traiteur_id' => $berbere->id,
            'nom' => 'Tajines authentiques',
            'description' => 'Sélection de 4 tajines préparés à l\'ancienne, dans des plats en terre cuite.',
            'prix_par_personne' => 240,
            'type' => 'diner_traditionnel',
            'contenu' => [
                'Salades marocaines variées',
                'Choix parmi 4 tajines (kefta, agneau, poulet, légumes)',
                'Pain berbère',
                'Pâtisseries traditionnelles',
                'Thé à la menthe',
            ],
            'duree_minutes' => 120,
            'min_personnes' => 100,
            'ordre_affichage' => 2,
        ]);

        Formule::create([
            'traiteur_id' => $berbere->id,
            'nom' => 'Buffet authentique',
            'description' => 'Buffet 100% berbère, plats traditionnels en libre-service.',
            'prix_par_personne' => 180,
            'type' => 'buffet',
            'contenu' => [
                '3 tajines + couscous au choix',
                'Méchoui (option)',
                'Salades berbères variées',
                'Pâtisseries maison',
                'Jus de fruits frais',
            ],
            'duree_minutes' => 120,
            'min_personnes' => 100,
            'ordre_affichage' => 3,
        ]);

        // ============================================
        // 4. TRAITEUR ROYAL — 4 formules
        // ============================================
        $royal = $this->getTraiteurParNom('Traiteur Royal');

        Formule::create([
            'traiteur_id' => $royal->id,
            'nom' => 'Cocktail premium international',
            'description' => 'Cocktail haut de gamme avec stations à thème, fusion internationale.',
            'prix_par_personne' => 220,
            'type' => 'cocktail',
            'contenu' => [
                'Station fruits de mer',
                'Station orientale (briouates, pastillas)',
                'Station internationale (sushis, mini-burgers)',
                'Open bar mocktails de prestige',
                'Pâtisseries fines',
            ],
            'duree_minutes' => 150,
            'min_personnes' => 150,
            'ordre_affichage' => 1,
        ]);

        Formule::create([
            'traiteur_id' => $royal->id,
            'nom' => 'Dîner royal 5 services',
            'description' => 'Menu fusion marocaine et internationale, service à table synchronisé.',
            'prix_par_personne' => 480,
            'type' => 'gastronomique',
            'contenu' => [
                'Amuse-bouche signature',
                'Entrée froide (tartare ou carpaccio)',
                'Entrée chaude (pastilla raffinée)',
                'Plat principal (au choix)',
                'Dessert composé du chef',
            ],
            'duree_minutes' => 200,
            'min_personnes' => 150,
            'ordre_affichage' => 2,
        ]);

        Formule::create([
            'traiteur_id' => $royal->id,
            'nom' => 'Menu prestige 7 services',
            'description' => 'L\'expérience ultime : 7 services dégustation, accords mets-thés, service de prestige.',
            'prix_par_personne' => 750,
            'type' => 'gastronomique',
            'contenu' => [
                'Trilogie d\'amuse-bouches',
                'Entrée froide signature',
                'Entrée chaude',
                'Poisson noble',
                'Viande premium',
                'Pré-dessert',
                'Dessert composé + mignardises',
            ],
            'duree_minutes' => 240,
            'min_personnes' => 200,
            'ordre_affichage' => 3,
        ]);

        Formule::create([
            'traiteur_id' => $royal->id,
            'nom' => 'Buffet international',
            'description' => 'Grand buffet avec stations marocaines, méditerranéennes et asiatiques.',
            'prix_par_personne' => 350,
            'type' => 'buffet',
            'contenu' => [
                'Station orientale complète',
                'Station méditerranéenne',
                'Station asiatique (sushis, woks)',
                'Show cooking grillades',
                'Buffet desserts du monde',
                'Bar à smoothies et jus',
            ],
            'duree_minutes' => 150,
            'min_personnes' => 200,
            'ordre_affichage' => 4,
        ]);
    }

    // ============================================
    // METHODE UTILE : récupère un traiteur via le nom du prestataire
    // Évite de répéter la même requête pour chaque formule
    // ============================================
    private function getTraiteurParNom(string $nom): Traiteur
    {
        $prestataire = Prestataire::where('nom_etablissement', $nom)->firstOrFail();
        return $prestataire->traiteur;
    }
}