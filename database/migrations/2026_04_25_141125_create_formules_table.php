<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('formules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('traiteur_id')->constrained('traiteurs')->onDelete('cascade');
            $table->string('nom', 150);
            $table->text('description')->nullable();
            $table->decimal('prix_par_personne', 10, 2);
            $table->enum('type', [
                'cocktail',
                'diner_traditionnel',
                'gastronomique',
                'buffet',
                'pack_inclus'
            ]);
            $table->json('contenu')->nullable();
            $table->integer('duree_minutes')->nullable();
            $table->integer('min_personnes');
            $table->integer('ordre_affichage')->default(0);
            $table->boolean('actif')->default(true);
            $table->timestamps();

            $table->index('traiteur_id');
            $table->index('actif');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('formules');
    }
};