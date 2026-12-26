<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PackItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'pack_id',
        'type_prestataire',
        'prestataire_id',
        'description',
    ];

    // RELATIONS

    // Un item appartient à un pack
    public function pack()
    {
        return $this->belongsTo(Pack::class);
    }

    // Un item peut être lié à un prestataire spécifique (optionnel)
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }
}