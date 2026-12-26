<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('disponibilites', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prestataire_id')->constrained('prestataires')->onDelete('cascade');
            $table->date('date');
            $table->enum('statut', ['libre', 'reserve', 'bloque'])->default('libre');
            $table->foreignId('devis_id')->nullable()->constrained('devis')->onDelete('set null');
            $table->string('note', 255)->nullable();
            $table->timestamps();

            $table->unique(['prestataire_id', 'date']);
            $table->index('date');
            $table->index('statut');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('disponibilites');
    }
};