<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Formule extends Model
{
    use HasFactory;

    protected $fillable = [
        'traiteur_id',
        'nom',
        'description',
        'prix_par_personne',
        'type',
        'contenu',
        'duree_minutes',
        'min_personnes',
        'ordre_affichage',
        'actif',
    ];

    protected $casts = [
        'prix_par_personne' => 'decimal:2',
        'contenu' => 'array',
        'duree_minutes' => 'integer',
        'min_personnes' => 'integer',
        'ordre_affichage' => 'integer',
        'actif' => 'boolean',
    ];

    // RELATIONS

    // Une formule appartient à un traiteur
    public function traiteur()
    {
        return $this->belongsTo(Traiteur::class);
    }

    // Une formule peut être référencée dans plusieurs devis
    public function devis()
    {
        return $this->hasMany(Devis::class);
    }

    // METHODES UTILES

    // Calcule le prix total pour un nombre d'invités donné
    public function calculerPrixTotal(int $nbInvites): float
    {
        return $this->prix_par_personne * $nbInvites;
    }
}