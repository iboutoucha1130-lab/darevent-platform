<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('favoris', function (Blueprint $table) {
            $table->id();
            $table->foreignId('couple_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('prestataire_id')->constrained('prestataires')->onDelete('cascade');
            $table->timestamp('created_at')->useCurrent();

            $table->unique(['couple_id', 'prestataire_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favoris');
    }
};