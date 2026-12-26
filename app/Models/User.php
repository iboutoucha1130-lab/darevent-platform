<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;


class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'prenom',
        'email',
        'password',
        'role',
        'telephone',
        'ville',
        'date_mariage',
        'prenom_conjoint',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'date_mariage' => 'date',
    ];

    // RELATIONS

    // Un user de rôle 'prestataire' a un profil prestataire associé
    public function prestataire()
    {
        return $this->hasOne(Prestataire::class);
    }

    // Un couple a plusieurs demandes de devis
    public function devis()
    {
        return $this->hasMany(Devis::class, 'couple_id');
    }

    // Un couple a plusieurs favoris
    public function favoris()
    {
        return $this->hasMany(Favori::class, 'couple_id');
    }

    // Un couple a laissé plusieurs avis
    public function avis()
    {
        return $this->hasMany(Avis::class, 'couple_id');
    }

    // Un user a un historique de conversations IA
    public function conversationsIA()
    {
        return $this->hasMany(ConversationIA::class);
    }

    // METHODES UTILES

    public function estCouple(): bool
    {
        return $this->role === 'couple';
    }

    public function estPrestataire(): bool
    {
        return $this->role === 'prestataire';
    }

    public function estAdmin(): bool
    {
        return $this->role === 'admin';
    }
}