<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('prestataires', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->onDelete('cascade');
            $table->enum('type', [
                'salle',
                'traiteur',
                'photographe',
                'dj',
                'negafa',
                'decorateur',
                'henne_coiffure',
                'voiture'
            ]);
            $table->string('nom_etablissement', 150);
            $table->text('description')->nullable();
            $table->string('ville_principale', 100);
            $table->string('adresse', 255)->nullable();
            $table->year('annee_creation')->nullable();
            $table->boolean('statut_verifie')->default(false);
            $table->string('certificat_url', 255)->nullable();
            $table->decimal('note_moyenne', 3, 2)->default(0);
            $table->integer('nb_vues')->default(0);
            $table->timestamps();

            $table->index('type');
            $table->index('ville_principale');
            $table->index('statut_verifie');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prestataires');
    }
};