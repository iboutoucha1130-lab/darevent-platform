<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Prestataire extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'type',
        'nom_etablissement',
        'description',
        'ville_principale',
        'adresse',
        'annee_creation',
        'statut_verifie',
        'certificat_url',
        'note_moyenne',
        'nb_vues',
    ];

    protected $casts = [
        'statut_verifie' => 'boolean',
        'note_moyenne' => 'decimal:2',
        'annee_creation' => 'integer',
        'nb_vues' => 'integer',
    ];

    // RELATIONS

    // Un prestataire appartient à un user
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Si c'est une salle, profil salle associé
    public function salle()
    {
        return $this->hasOne(Salle::class);
    }

    // Si c'est un traiteur, profil traiteur associé
    public function traiteur()
    {
        return $this->hasOne(Traiteur::class);
    }

    // Photos de la galerie du prestataire
    public function photos()
    {
        return $this->hasMany(Photo::class)->orderBy('ordre');
    }

    // Devis reçus par ce prestataire
    public function devisRecus()
    {
        return $this->hasMany(Devis::class);
    }

    // Disponibilités du prestataire (calendrier)
    public function disponibilites()
    {
        return $this->hasMany(Disponibilite::class);
    }

    // Avis reçus
    public function avis()
    {
        return $this->hasMany(Avis::class);
    }

    // METHODES UTILES

    public function estVerifie(): bool
    {
        return $this->statut_verifie;
    }
}