<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('salles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prestataire_id')->unique()->constrained('prestataires')->onDelete('cascade');
            $table->string('quartier', 100);
            $table->decimal('latitude', 10, 7);
            $table->decimal('longitude', 10, 7);
            $table->integer('capacite_min');
            $table->integer('capacite_max');
            $table->decimal('prix_journee', 10, 2)->nullable();
            $table->decimal('prix_soiree', 10, 2)->nullable();
            $table->decimal('prix_weekend', 10, 2)->nullable();
            $table->integer('nb_parking')->default(0);
            $table->json('services_inclus')->nullable();
            $table->boolean('traiteur_libre')->default(true);
            $table->timestamps();

            $table->index(['latitude', 'longitude']);
            $table->index('capacite_max');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('salles');
    }
};