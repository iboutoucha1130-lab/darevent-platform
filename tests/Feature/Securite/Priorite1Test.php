<?php

namespace Tests\Feature\Securite;

use Tests\TestCase;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\Test;

class Priorite1Test extends TestCase
{
    // =========================================================
    // 1. AUTHENTIFICATION PAR TOKENS SANCTUM
    // =========================================================

    #[Test]
    public function acces_sans_token_retourne_401()
    {
        $response = $this->getJson('/api/me');
        $response->assertStatus(401);
    }

    #[Test]
    public function acces_avec_token_bidon_retourne_401()
    {
        $response = $this->withHeaders([
            'Authorization' => 'Bearer token_totalement_invalide_abc123'
        ])->getJson('/api/me');
        $response->assertStatus(401);
    }

    #[Test]
    public function acces_avec_token_valide_retourne_les_infos_utilisateur()
    {
        $user = User::where('email', 'hamza@marocwedding.ma')->first();
        $response = $this->actingAs($user, 'sanctum')
                         ->getJson('/api/me');
        $response->assertStatus(200);
        $response->assertJsonFragment([
            'email' => 'hamza@marocwedding.ma'
        ]);
    }

    #[Test]
    public function apres_logout_le_token_ne_fonctionne_plus()
    {
        // Étape 1 : login → obtenir un vrai token
        $loginResponse = $this->postJson('/api/login', [
            'email'    => 'hamza@marocwedding.ma',
            'password' => 'motdepasse',
        ]);

        $loginResponse->assertStatus(200);
        $token = $loginResponse->json('token');
        $this->assertNotNull($token);

        // Le token est au format "id|hash_brut"
        // Sanctum stocke hash('sha256', hash_brut) dans la colonne token
        $tokenBrut  = explode('|', $token)[1];
        $tokenHashe = hash('sha256', $tokenBrut);

        // Vérifier que le token existe avant le logout
        $this->assertDatabaseHas('personal_access_tokens', [
            'token' => $tokenHashe,
        ]);

        // Étape 2 : logout
        $this->withHeaders([
            'Authorization' => 'Bearer ' . $token
        ])->postJson('/api/logout');

        // Étape 3 : le token doit avoir disparu de la BDD
        // C'est la preuve réelle que le logout révoque l'accès
        $this->assertDatabaseMissing('personal_access_tokens', [
            'token' => $tokenHashe,
        ]);
    }

    // =========================================================
    // 2. HASHAGE DES MOTS DE PASSE AVEC BCRYPT
    // =========================================================

    #[Test]
    public function le_mot_de_passe_nest_jamais_stocke_en_clair()
    {
        $user = User::where('email', 'hamza@marocwedding.ma')->first();
        $this->assertNotEquals('motdepasse', $user->password);
    }

    #[Test]
    public function le_mot_de_passe_est_hashe_avec_bcrypt()
    {
        $user = User::where('email', 'hamza@marocwedding.ma')->first();
        $this->assertStringStartsWith('$2y$', $user->password);
    }

    #[Test]
    public function le_bon_mot_de_passe_est_reconnu_via_hash_check()
    {
        $user = User::where('email', 'hamza@marocwedding.ma')->first();
        $this->assertTrue(Hash::check('motdepasse', $user->password));
    }

    #[Test]
    public function un_mauvais_mot_de_passe_est_rejete_via_hash_check()
    {
        $user = User::where('email', 'hamza@marocwedding.ma')->first();
        $this->assertFalse(Hash::check('mauvais_mot_de_passe', $user->password));
    }

    #[Test]
    public function des_mots_de_passe_identiques_produisent_des_hashs_differents()
    {
        $hash1 = Hash::make('motdepasse');
        $hash2 = Hash::make('motdepasse');
        $this->assertNotEquals($hash1, $hash2);
        $this->assertTrue(Hash::check('motdepasse', $hash1));
        $this->assertTrue(Hash::check('motdepasse', $hash2));
    }

    #[Test]
    public function identifiants_incorrects_retournent_401()
    {
        $response = $this->postJson('/api/login', [
            'email'    => 'hamza@marocwedding.ma',
            'password' => 'mauvais_mot_de_passe',
        ]);
        $response->assertStatus(401);
        $response->assertJsonFragment(['message' => 'Identifiants incorrects']);
    }

    // =========================================================
    // 3. CONTRÔLE D'ACCÈS PAR RÔLES (RBAC)
    // =========================================================

    #[Test]
    public function un_couple_ne_peut_pas_acceder_aux_routes_prestataire()
    {
        $couple = User::where('email', 'hamza@marocwedding.ma')->first();
        $response = $this->actingAs($couple, 'sanctum')
                         ->getJson('/api/devis/recus');
        $response->assertStatus(403);
    }

    #[Test]
    public function un_prestataire_ne_peut_pas_acceder_aux_routes_couple()
    {
        $prestataire = User::where('email', 'oliviers@marocwedding.ma')->first();
        $response = $this->actingAs($prestataire, 'sanctum')
                         ->getJson('/api/devis/mes-demandes');
        $response->assertStatus(403);
    }

    #[Test]
    public function un_prestataire_ne_peut_pas_acceder_au_panel_admin()
    {
        $prestataire = User::where('email', 'oliviers@marocwedding.ma')->first();
        $response = $this->actingAs($prestataire, 'sanctum')
                         ->getJson('/api/admin/stats');
        $response->assertStatus(403);
    }

    #[Test]
    public function un_couple_ne_peut_pas_acceder_au_panel_admin()
    {
        $couple = User::where('email', 'hamza@marocwedding.ma')->first();
        $response = $this->actingAs($couple, 'sanctum')
                         ->getJson('/api/admin/stats');
        $response->assertStatus(403);
    }

    #[Test]
    public function un_admin_peut_acceder_au_panel_admin()
    {
        $admin = User::where('email', 'admin@marocwedding.ma')->first();
        $response = $this->actingAs($admin, 'sanctum')
                         ->getJson('/api/admin/stats');
        $response->assertStatus(200);
    }

    // =========================================================
    // 4. VALIDATION STRICTE DES ENTRÉES UTILISATEUR
    // =========================================================

    #[Test]
    public function creer_une_salle_sans_champs_requis_retourne_422()
    {
        $prestataire = User::where('email', 'oliviers@marocwedding.ma')->first();
        $response = $this->actingAs($prestataire, 'sanctum')
                         ->postJson('/api/salles', []);
        $response->assertStatus(422);
        $response->assertJsonValidationErrors([
            'nom_etablissement',
            'description',
            'ville_principale',
            'adresse',
            'quartier',
            'latitude',
            'longitude',
            'capacite_min',
            'capacite_max',
        ]);
    }

    #[Test]
    public function capacite_max_inferieure_a_capacite_min_retourne_422()
    {
        $prestataire = User::where('email', 'oliviers@marocwedding.ma')->first();
        $response = $this->actingAs($prestataire, 'sanctum')
                         ->postJson('/api/salles', [
                             'nom_etablissement' => 'Salle Test',
                             'description'       => 'Une description valide',
                             'ville_principale'  => 'Marrakech',
                             'adresse'           => '12 Rue Test',
                             'quartier'          => 'Médina',
                             'latitude'          => 31.6295,
                             'longitude'         => -7.9811,
                             'capacite_min'      => 500,
                             'capacite_max'      => 100,
                         ]);
        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['capacite_max']);
    }

    #[Test]
    public function latitude_hors_plage_valide_retourne_422()
    {
        $prestataire = User::where('email', 'oliviers@marocwedding.ma')->first();
        $response = $this->actingAs($prestataire, 'sanctum')
                         ->postJson('/api/salles', [
                             'nom_etablissement' => 'Salle Test',
                             'description'       => 'Une description valide',
                             'ville_principale'  => 'Marrakech',
                             'adresse'           => '12 Rue Test',
                             'quartier'          => 'Médina',
                             'latitude'          => 999,
                             'longitude'         => -7.9811,
                             'capacite_min'      => 100,
                             'capacite_max'      => 500,
                         ]);
        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['latitude']);
    }

    #[Test]
    public function prix_negatif_retourne_422()
    {
        $prestataire = User::where('email', 'oliviers@marocwedding.ma')->first();
        $response = $this->actingAs($prestataire, 'sanctum')
                         ->postJson('/api/salles', [
                             'nom_etablissement' => 'Salle Test',
                             'description'       => 'Une description valide',
                             'ville_principale'  => 'Marrakech',
                             'adresse'           => '12 Rue Test',
                             'quartier'          => 'Médina',
                             'latitude'          => 31.6295,
                             'longitude'         => -7.9811,
                             'capacite_min'      => 100,
                             'capacite_max'      => 500,
                             'prix_journee'      => -5000,
                         ]);
        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['prix_journee']);
    }

    // =========================================================
    // 5. PROTECTION CONTRE L'INJECTION SQL (Eloquent ORM)
    // =========================================================

    #[Test]
    public function injection_sql_dans_filtre_ville_ne_retourne_pas_derreur_sql()
    {
        $response = $this->getJson("/api/salles?ville=' OR '1'='1");
        $response->assertStatus(200);
        $contenu = $response->getContent();
        $this->assertStringNotContainsStringIgnoringCase('SQLSTATE',    $contenu);
        $this->assertStringNotContainsStringIgnoringCase('syntax error', $contenu);
        $this->assertStringNotContainsStringIgnoringCase('mysql_fetch',  $contenu);
    }

    #[Test]
    public function injection_sql_dans_login_ne_donne_pas_acces()
    {
        $response = $this->postJson('/api/login', [
            'email'    => "' OR '1'='1' --",
            'password' => 'nimporte',
        ]);
        $this->assertNotEquals(200, $response->status());
    }

    #[Test]
    public function injection_sql_dans_id_salle_ne_fonctionne_pas()
    {
        $response = $this->getJson("/api/salles/1 OR 1=1");
        $response->assertStatus(404);
    }
}