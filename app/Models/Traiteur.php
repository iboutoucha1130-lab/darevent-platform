<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Traiteur extends Model
{
    use HasFactory;

    protected $fillable = [
        'prestataire_id',
        'type_cuisine',
        'min_personnes',
        'ratio_service',
        'zones_couverture',
        'options_speciales',
        'delai_min_jours',
    ];

    protected $casts = [
        'zones_couverture' => 'array',
        'options_speciales' => 'array',
        'min_personnes' => 'integer',
        'delai_min_jours' => 'integer',
    ];

    // RELATIONS

    // Un traiteur appartient à un prestataire
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }

    // Un traiteur a plusieurs formules
    public function formules()
    {
        return $this->hasMany(Formule::class)->orderBy('ordre_affichage');
    }

    // Formules actives uniquement (pour l'affichage public)
    public function formulesActives()
    {
        return $this->hasMany(Formule::class)->where('actif', true)->orderBy('ordre_affichage');
    }
}