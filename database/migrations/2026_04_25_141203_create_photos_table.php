<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('photos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prestataire_id')->constrained('prestataires')->onDelete('cascade');
            $table->string('chemin', 255);
            $table->string('legende', 255)->nullable();
            $table->integer('ordre')->default(0);
            $table->enum('type', [
                'principale',
                'galerie',
                'plat',
                'salle_interieur',
                'salle_exterieur'
            ])->default('galerie');
            $table->timestamps();

            $table->index('prestataire_id');
            $table->index('type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('photos');
    }
};