<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Photo extends Model
{
    use HasFactory;

    protected $fillable = [
        'prestataire_id',
        'chemin',
        'legende',
        'ordre',
        'type',
    ];

    protected $casts = [
        'ordre' => 'integer',
    ];

    public function prestataire(): BelongsTo
    {
        return $this->belongsTo(Prestataire::class);
    }

    // URL publique calculée à partir du chemin de stockage
    public function urlPublique(): string
    {
        return asset('storage/' . $this->chemin);
    }
}