<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // ============================================
        // COMPTE COUPLE DE DÉMO
        // Login : hamza@marocwedding.ma / motdepasse
        // ============================================
        User::create([
            'name' => 'Bennani',
            'prenom' => 'Hamza',
            'email' => 'hamza@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'couple',
            'telephone' => '+212661234567',
            'ville' => 'Rabat',
            'date_mariage' => '2026-06-14',
            'prenom_conjoint' => 'Basma',
        ]);

        // ============================================
        // COMPTES PRESTATAIRES (6 salles + 4 traiteurs)
        // Login générique : prestataire@marocwedding.ma / motdepasse
        // Ces users seront liés à des prestataires dans les seeders suivants
        // ============================================

        // Salles à Marrakech
        User::create([
            'name' => 'Domaine des Oliviers',
            'prenom' => 'Mohammed',
            'email' => 'oliviers@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212662345678',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Riad Al-Qasr',
            'prenom' => 'Karim',
            'email' => 'riadqasr@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212663456789',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Villa Agafay',
            'prenom' => 'Youssef',
            'email' => 'agafay@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212664567890',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Jnane Tamsna',
            'prenom' => 'Hassan',
            'email' => 'jnane@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212665678901',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Salle Atlas',
            'prenom' => 'Rachid',
            'email' => 'atlas@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212666789012',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Kasbah Bab Ourika',
            'prenom' => 'Omar',
            'email' => 'ourika@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212667890123',
            'ville' => 'Marrakech',
        ]);

        // Traiteurs à Marrakech
        User::create([
            'name' => 'Dar Zitoun',
            'prenom' => 'Abdelaziz',
            'email' => 'darzitoun@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212668901234',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Saveurs du Palais',
            'prenom' => 'Rachid',
            'email' => 'palais@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212669012345',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'La Table Berbère',
            'prenom' => 'Hicham',
            'email' => 'berbere@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212670123456',
            'ville' => 'Marrakech',
        ]);

        User::create([
            'name' => 'Traiteur Royal',
            'prenom' => 'Said',
            'email' => 'royal@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'prestataire',
            'telephone' => '+212671234567',
            'ville' => 'Marrakech',
        ]);

        // ============================================
        // COMPTE ADMIN
        // Login : admin@marocwedding.ma / motdepasse
        // ============================================
        User::create([
            'name' => 'Admin',
            'prenom' => 'Marocwedding',
            'email' => 'admin@marocwedding.ma',
            'password' => Hash::make('motdepasse'),
            'role' => 'admin',
        ]);
    }
}