<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('prenom', 100)->nullable()->after('name');
            $table->enum('role', ['couple', 'prestataire', 'admin'])->default('couple')->after('email');
            $table->string('telephone', 20)->nullable()->after('role');
            $table->string('ville', 100)->nullable()->after('telephone');
            $table->date('date_mariage')->nullable()->after('ville');
            $table->string('prenom_conjoint', 100)->nullable()->after('date_mariage');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'prenom',
                'role',
                'telephone',
                'ville',
                'date_mariage',
                'prenom_conjoint',
            ]);
        });
    }
};