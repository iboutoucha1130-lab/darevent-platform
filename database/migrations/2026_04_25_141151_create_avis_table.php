<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('avis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('couple_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('prestataire_id')->constrained('prestataires')->onDelete('cascade');
            $table->tinyInteger('note_globale')->unsigned();
            $table->tinyInteger('note_qualite')->unsigned()->nullable();
            $table->tinyInteger('note_ponctualite')->unsigned()->nullable();
            $table->tinyInteger('note_service')->unsigned()->nullable();
            $table->tinyInteger('note_qualite_prix')->unsigned()->nullable();
            $table->text('commentaire');
            $table->text('reponse_prestataire')->nullable();
            $table->date('date_evenement')->nullable();
            $table->boolean('verifie')->default(false);
            $table->timestamps();

            $table->index('prestataire_id');
            $table->index('verifie');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('avis');
    }
};