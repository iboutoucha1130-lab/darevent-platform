<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('devis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('couple_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('prestataire_id')->constrained('prestataires')->onDelete('cascade');
            $table->foreignId('formule_id')->nullable()->constrained('formules')->onDelete('set null');
            $table->date('date_evenement');
            $table->integer('nb_invites');
            $table->string('lieu_prestation', 150)->nullable();
            $table->text('message')->nullable();
            $table->decimal('montant_estime', 10, 2)->nullable();
            $table->decimal('montant_propose', 10, 2)->nullable();
            $table->enum('statut', [
                'en_attente',
                'repondu',
                'accepte',
                'refuse',
                'expire'
            ])->default('en_attente');
            $table->text('reponse_prestataire')->nullable();
            $table->timestamp('date_reponse')->nullable();
            $table->timestamps();

            $table->index('couple_id');
            $table->index('prestataire_id');
            $table->index('statut');
            $table->index('date_evenement');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('devis');
    }
};