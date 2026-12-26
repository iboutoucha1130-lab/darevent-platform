<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Favori extends Model
{
    use HasFactory;

    // Désactive updated_at car la table n'a que created_at
    public $timestamps = false;

    // Précise le nom de la table (sinon Laravel chercherait "favoris" au pluriel anglais)
    protected $table = 'favoris';

    protected $fillable = [
        'couple_id',
        'prestataire_id',
        'created_at',
    ];

    protected $casts = [
        'created_at' => 'datetime',
    ];

    // RELATIONS

    // Le couple qui a mis en favori
    public function couple()
    {
        return $this->belongsTo(User::class, 'couple_id');
    }

    // Le prestataire mis en favori
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }
}