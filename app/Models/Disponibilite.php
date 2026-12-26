<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Disponibilite extends Model
{
    use HasFactory;

    protected $fillable = [
        'prestataire_id',
        'date',
        'statut',
        'devis_id',
        'note',
    ];

    protected $casts = [
        'date' => 'date',
    ];

    // RELATIONS

    // À quel prestataire appartient cette disponibilité
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }

    // Si le jour est réservé, à quel devis correspond la réservation
    public function devis()
    {
        return $this->belongsTo(Devis::class);
    }

    // METHODES UTILES

    public function estLibre(): bool
    {
        return $this->statut === 'libre';
    }

    public function estReserve(): bool
    {
        return $this->statut === 'reserve';
    }

    public function estBloque(): bool
    {
        return $this->statut === 'bloque';
    }
}