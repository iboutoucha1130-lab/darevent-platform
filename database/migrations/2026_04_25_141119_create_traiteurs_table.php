<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('traiteurs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prestataire_id')->unique()->constrained('prestataires')->onDelete('cascade');
            $table->string('type_cuisine', 100);
            $table->integer('min_personnes');
            $table->string('ratio_service', 20)->nullable();
            $table->json('zones_couverture')->nullable();
            $table->json('options_speciales')->nullable();
            $table->integer('delai_min_jours')->default(30);
            $table->timestamps();

            $table->index('type_cuisine');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('traiteurs');
    }
};