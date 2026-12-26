<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Salle extends Model
{
    use HasFactory;

    protected $fillable = [
        'prestataire_id',
        'quartier',
        'latitude',
        'longitude',
        'capacite_min',
        'capacite_max',
        'prix_journee',
        'prix_soiree',
        'prix_weekend',
        'nb_parking',
        'services_inclus',
        'traiteur_libre',
    ];

    protected $casts = [
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'prix_journee' => 'decimal:2',
        'prix_soiree' => 'decimal:2',
        'prix_weekend' => 'decimal:2',
        'services_inclus' => 'array',
        'traiteur_libre' => 'boolean',
        'capacite_min' => 'integer',
        'capacite_max' => 'integer',
        'nb_parking' => 'integer',
    ];

    // RELATIONS

    // Une salle appartient à un prestataire
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }
}