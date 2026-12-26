<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pack_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pack_id')->constrained('packs')->onDelete('cascade');
            $table->enum('type_prestataire', [
                'salle',
                'traiteur',
                'photographe',
                'dj',
                'negafa',
                'decorateur',
                'voiture'
            ]);
            $table->foreignId('prestataire_id')->nullable()->constrained('prestataires')->onDelete('set null');
            $table->string('description', 255)->nullable();
            $table->timestamps();

            $table->index('pack_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pack_items');
    }
};