<?php

namespace Database\Seeders;

use App\Models\Prestataire;
use App\Models\Traiteur;
use App\Models\User;
use Illuminate\Database\Seeder;

class PrestataireTraiteurSeeder extends Seeder
{
    public function run(): void
    {
        // ============================================
        // 4 TRAITEURS À MARRAKECH
        // Chaque traiteur = 1 user (créé dans UserSeeder) + 1 prestataire + 1 traiteur
        // Les formules sont créées dans FormuleSeeder
        // ============================================

        $traiteurs = [
            [
                'email_user' => 'darzitoun@marocwedding.ma',
                'nom_etablissement' => 'Traiteur Dar Zitoun',
                'description' => 'Traiteur familial établi en 2008, spécialisé dans la cuisine marocaine traditionnelle. Équipe de 5 chefs, capacité jusqu\'à 400 couverts.',
                'adresse' => 'Quartier Targa, Palmeraie, Marrakech',
                'type_cuisine' => 'marocaine_traditionnelle',
                'min_personnes' => 80,
                'ratio_service' => '1:15',
                'zones_couverture' => [
                    ['ville' => 'Marrakech', 'supplement' => 0],
                    ['ville' => 'Palmeraie', 'supplement' => 0],
                    ['ville' => 'Agafay', 'supplement' => 0],
                    ['ville' => 'Ourika', 'supplement' => 800],
                    ['ville' => 'Essaouira', 'supplement' => 1500],
                ],
                'options_speciales' => ['halal', 'vegetarien', 'menu_enfant'],
                'delai_min_jours' => 45,
                'note_moyenne' => 4.8,
                'annee_creation' => 2008,
            ],
            [
                'email_user' => 'palais@marocwedding.ma',
                'nom_etablissement' => 'Saveurs du Palais',
                'description' => 'Cuisine marocaine moderne et raffinée, présentation gastronomique. Équipe expérimentée pour mariages haut de gamme.',
                'adresse' => 'Avenue Mohammed V, Guéliz, Marrakech',
                'type_cuisine' => 'moderne',
                'min_personnes' => 100,
                'ratio_service' => '1:12',
                'zones_couverture' => [
                    ['ville' => 'Marrakech', 'supplement' => 0],
                    ['ville' => 'Palmeraie', 'supplement' => 0],
                    ['ville' => 'Agafay', 'supplement' => 500],
                    ['ville' => 'Ourika', 'supplement' => 1000],
                ],
                'options_speciales' => ['halal', 'vegetarien', 'sans_gluten'],
                'delai_min_jours' => 60,
                'note_moyenne' => 4.7,
                'annee_creation' => 2014,
            ],
            [
                'email_user' => 'berbere@marocwedding.ma',
                'nom_etablissement' => 'La Table Berbère',
                'description' => 'Cuisine traditionnelle berbère et amazigh authentique. Spécialités méchoui, tagines préparés à l\'ancienne.',
                'adresse' => 'Quartier Massira, Marrakech',
                'type_cuisine' => 'marocaine_traditionnelle',
                'min_personnes' => 100,
                'ratio_service' => '1:18',
                'zones_couverture' => [
                    ['ville' => 'Marrakech', 'supplement' => 0],
                    ['ville' => 'Palmeraie', 'supplement' => 0],
                    ['ville' => 'Agafay', 'supplement' => 600],
                    ['ville' => 'Ourika', 'supplement' => 700],
                    ['ville' => 'Atlas', 'supplement' => 1200],
                ],
                'options_speciales' => ['halal', 'mechoui_specialty'],
                'delai_min_jours' => 30,
                'note_moyenne' => 4.5,
                'annee_creation' => 2011,
            ],
            [
                'email_user' => 'royal@marocwedding.ma',
                'nom_etablissement' => 'Traiteur Royal',
                'description' => 'Traiteur événementiel haut de gamme, fusion marocaine et internationale. Service à table synchronisé pour grands événements.',
                'adresse' => 'Boulevard Allal Al Fassi, Marrakech',
                'type_cuisine' => 'fusion',
                'min_personnes' => 150,
                'ratio_service' => '1:10',
                'zones_couverture' => [
                    ['ville' => 'Marrakech', 'supplement' => 0],
                    ['ville' => 'Palmeraie', 'supplement' => 0],
                    ['ville' => 'Agafay', 'supplement' => 0],
                    ['ville' => 'Ourika', 'supplement' => 800],
                    ['ville' => 'Casablanca', 'supplement' => 3500],
                ],
                'options_speciales' => ['halal', 'vegetarien', 'casher_sur_demande', 'sans_gluten', 'menu_enfant'],
                'delai_min_jours' => 90,
                'note_moyenne' => 4.9,
                'annee_creation' => 2016,
            ],
        ];

        foreach ($traiteurs as $donnees) {
            $user = User::where('email', $donnees['email_user'])->first();

            $prestataire = Prestataire::create([
                'user_id' => $user->id,
                'type' => 'traiteur',
                'nom_etablissement' => $donnees['nom_etablissement'],
                'description' => $donnees['description'],
                'ville_principale' => 'Marrakech',
                'adresse' => $donnees['adresse'],
                'annee_creation' => $donnees['annee_creation'],
                'statut_verifie' => true,
                'note_moyenne' => $donnees['note_moyenne'],
                'nb_vues' => rand(800, 3000),
            ]);

            Traiteur::create([
                'prestataire_id' => $prestataire->id,
                'type_cuisine' => $donnees['type_cuisine'],
                'min_personnes' => $donnees['min_personnes'],
                'ratio_service' => $donnees['ratio_service'],
                'zones_couverture' => $donnees['zones_couverture'],
                'options_speciales' => $donnees['options_speciales'],
                'delai_min_jours' => $donnees['delai_min_jours'],
            ]);
        }
    }
}