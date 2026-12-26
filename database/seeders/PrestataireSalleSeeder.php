<?php

namespace Database\Seeders;

use App\Models\Prestataire;
use App\Models\Salle;
use App\Models\User;
use Illuminate\Database\Seeder;

class PrestataireSalleSeeder extends Seeder
{
    public function run(): void
    {
        // ============================================
        // 6 SALLES À MARRAKECH (coordonnées GPS réelles)
        // Chaque salle = 1 user (rôle prestataire) + 1 prestataire + 1 salle
        // Les users ont été créés dans UserSeeder, on les retrouve par email
        // ============================================

        $salles = [
            [
                'email_user' => 'oliviers@marocwedding.ma',
                'nom_etablissement' => 'Domaine des Oliviers',
                'description' => 'Domaine d\'exception au cœur de la Palmeraie, alliant architecture marocaine traditionnelle et confort moderne. Capacité jusqu\'à 300 personnes en intérieur ou extérieur.',
                'quartier' => 'Palmeraie',
                'adresse' => 'Route de Fès, Palmeraie, Marrakech',
                'latitude' => 31.6816,
                'longitude' => -8.0198,
                'capacite_min' => 80,
                'capacite_max' => 300,
                'prix_journee' => 35000,
                'prix_soiree' => 28000,
                'prix_weekend' => 50000,
                'nb_parking' => 100,
                'services_inclus' => ['climatisation', 'tables_chaises', 'nappes', 'menage', 'eclairage', 'sonorisation_base'],
                'traiteur_libre' => true,
                'note_moyenne' => 4.7,
                'annee_creation' => 2010,
            ],
            [
                'email_user' => 'riadqasr@marocwedding.ma',
                'nom_etablissement' => 'Riad Al-Qasr',
                'description' => 'Riad authentique de la Médina de Marrakech, ambiance intime et raffinée. Idéal pour mariages traditionnels jusqu\'à 120 invités.',
                'quartier' => 'Médina',
                'adresse' => 'Derb Sidi Bouloukate, Médina, Marrakech',
                'latitude' => 31.6295,
                'longitude' => -7.9811,
                'capacite_min' => 50,
                'capacite_max' => 120,
                'prix_journee' => 28000,
                'prix_soiree' => 22000,
                'prix_weekend' => 40000,
                'nb_parking' => 30,
                'services_inclus' => ['tables_chaises', 'nappes', 'menage', 'eclairage', 'sonorisation_base'],
                'traiteur_libre' => true,
                'note_moyenne' => 4.5,
                'annee_creation' => 2005,
            ],
            [
                'email_user' => 'agafay@marocwedding.ma',
                'nom_etablissement' => 'Villa Agafay',
                'description' => 'Domaine désertique unique à 30 minutes de Marrakech, vue panoramique sur l\'Atlas. Parfait pour mariages thématiques exceptionnels.',
                'quartier' => 'Désert d\'Agafay',
                'adresse' => 'Route d\'Amezmiz, Agafay',
                'latitude' => 31.4500,
                'longitude' => -8.1500,
                'capacite_min' => 100,
                'capacite_max' => 200,
                'prix_journee' => 55000,
                'prix_soiree' => 45000,
                'prix_weekend' => 80000,
                'nb_parking' => 80,
                'services_inclus' => ['climatisation', 'tables_chaises', 'nappes', 'menage', 'eclairage', 'sonorisation_pro', 'tente_caidale'],
                'traiteur_libre' => true,
                'note_moyenne' => 4.9,
                'annee_creation' => 2015,
            ],
            [
                'email_user' => 'jnane@marocwedding.ma',
                'nom_etablissement' => 'Jnane Tamsna',
                'description' => 'Boutique-hôtel de charme dans la Palmeraie Nord, jardins luxuriants. Mariages intimes haut de gamme jusqu\'à 180 personnes.',
                'quartier' => 'Palmeraie Nord',
                'adresse' => 'Douar Abiad, Palmeraie, Marrakech',
                'latitude' => 31.6920,
                'longitude' => -8.0100,
                'capacite_min' => 60,
                'capacite_max' => 180,
                'prix_journee' => 40000,
                'prix_soiree' => 32000,
                'prix_weekend' => 58000,
                'nb_parking' => 50,
                'services_inclus' => ['climatisation', 'tables_chaises', 'nappes', 'menage', 'eclairage', 'jardin'],
                'traiteur_libre' => false,
                'note_moyenne' => 4.6,
                'annee_creation' => 2008,
            ],
            [
                'email_user' => 'atlas@marocwedding.ma',
                'nom_etablissement' => 'Salle Atlas',
                'description' => 'Grande salle de réception polyvalente dans le quartier Hivernage, capacité jusqu\'à 400 personnes. Tarifs accessibles.',
                'quartier' => 'Hivernage',
                'adresse' => 'Avenue Mohammed VI, Hivernage, Marrakech',
                'latitude' => 31.6258,
                'longitude' => -8.0089,
                'capacite_min' => 150,
                'capacite_max' => 400,
                'prix_journee' => 22000,
                'prix_soiree' => 18000,
                'prix_weekend' => 32000,
                'nb_parking' => 60,
                'services_inclus' => ['tables_chaises', 'eclairage'],
                'traiteur_libre' => false,
                'note_moyenne' => 4.2,
                'annee_creation' => 2012,
            ],
            [
                'email_user' => 'ourika@marocwedding.ma',
                'nom_etablissement' => 'Kasbah Bab Ourika',
                'description' => 'Kasbah perchée dans la vallée de l\'Ourika, vue spectaculaire sur les montagnes. Mariages exclusifs jusqu\'à 150 invités.',
                'quartier' => 'Vallée de l\'Ourika',
                'adresse' => 'Route de l\'Ourika, km 35',
                'latitude' => 31.3667,
                'longitude' => -7.7500,
                'capacite_min' => 80,
                'capacite_max' => 150,
                'prix_journee' => 42000,
                'prix_soiree' => 35000,
                'prix_weekend' => 60000,
                'nb_parking' => 40,
                'services_inclus' => ['climatisation', 'tables_chaises', 'nappes', 'menage', 'eclairage', 'sonorisation_pro'],
                'traiteur_libre' => true,
                'note_moyenne' => 4.8,
                'annee_creation' => 2007,
            ],
        ];

        foreach ($salles as $donnees) {
            // Trouver le user correspondant
            $user = User::where('email', $donnees['email_user'])->first();

            // Créer le prestataire
            $prestataire = Prestataire::create([
                'user_id' => $user->id,
                'type' => 'salle',
                'nom_etablissement' => $donnees['nom_etablissement'],
                'description' => $donnees['description'],
                'ville_principale' => 'Marrakech',
                'adresse' => $donnees['adresse'],
                'annee_creation' => $donnees['annee_creation'],
                'statut_verifie' => true,
                'note_moyenne' => $donnees['note_moyenne'],
                'nb_vues' => rand(500, 2500),
            ]);

            // Créer la salle associée
            Salle::create([
                'prestataire_id' => $prestataire->id,
                'quartier' => $donnees['quartier'],
                'latitude' => $donnees['latitude'],
                'longitude' => $donnees['longitude'],
                'capacite_min' => $donnees['capacite_min'],
                'capacite_max' => $donnees['capacite_max'],
                'prix_journee' => $donnees['prix_journee'],
                'prix_soiree' => $donnees['prix_soiree'],
                'prix_weekend' => $donnees['prix_weekend'],
                'nb_parking' => $donnees['nb_parking'],
                'services_inclus' => $donnees['services_inclus'],
                'traiteur_libre' => $donnees['traiteur_libre'],
            ]);
        }
    }
}