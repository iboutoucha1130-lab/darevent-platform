<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('packs', function (Blueprint $table) {
            $table->id();
            $table->string('nom', 100);
            $table->text('description')->nullable();
            $table->enum('type', ['essentiel', 'confort', 'premium', 'sur_mesure']);
            $table->decimal('reduction_pct', 5, 2)->default(0);
            $table->decimal('prix_min', 10, 2);
            $table->decimal('prix_max', 10, 2);
            $table->integer('nb_invites_min');
            $table->integer('nb_invites_max');
            $table->boolean('populaire')->default(false);
            $table->integer('ordre_affichage')->default(0);
            $table->timestamps();

            $table->index('type');
            $table->index('populaire');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('packs');
    }
};