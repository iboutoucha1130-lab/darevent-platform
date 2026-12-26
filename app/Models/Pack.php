<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pack extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'description',
        'type',
        'reduction_pct',
        'prix_min',
        'prix_max',
        'nb_invites_min',
        'nb_invites_max',
        'populaire',
        'ordre_affichage',
    ];

    protected $casts = [
        'reduction_pct' => 'decimal:2',
        'prix_min' => 'decimal:2',
        'prix_max' => 'decimal:2',
        'nb_invites_min' => 'integer',
        'nb_invites_max' => 'integer',
        'populaire' => 'boolean',
        'ordre_affichage' => 'integer',
    ];

    // RELATIONS

    // Un pack contient plusieurs items (composition du pack)
    public function items()
    {
        return $this->hasMany(PackItem::class);
    }

    // METHODES UTILES

    public function estPopulaire(): bool
    {
        return $this->populaire;
    }
}