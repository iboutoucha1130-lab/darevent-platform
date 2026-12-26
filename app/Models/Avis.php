<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Avis extends Model
{
    use HasFactory;

    // Précise le nom de la table (sinon Laravel chercherait "aves")
    protected $table = 'avis';

    protected $fillable = [
        'couple_id',
        'prestataire_id',
        'note_globale',
        'note_qualite',
        'note_ponctualite',
        'note_service',
        'note_qualite_prix',
        'commentaire',
        'reponse_prestataire',
        'date_evenement',
        'verifie',
    ];

    protected $casts = [
        'note_globale' => 'integer',
        'note_qualite' => 'integer',
        'note_ponctualite' => 'integer',
        'note_service' => 'integer',
        'note_qualite_prix' => 'integer',
        'date_evenement' => 'date',
        'verifie' => 'boolean',
    ];

    // RELATIONS

    // Le couple qui a laissé l'avis
    public function couple()
    {
        return $this->belongsTo(User::class, 'couple_id');
    }

    // Le prestataire concerné
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }

    // METHODES UTILES

    public function estVerifie(): bool
    {
        return $this->verifie;
    }

    // Calcule la moyenne des sous-notes (qualité, ponctualité, service, qualité-prix)
    public function moyenneSousNotes(): ?float
    {
        $notes = array_filter([
            $this->note_qualite,
            $this->note_ponctualite,
            $this->note_service,
            $this->note_qualite_prix,
        ]);

        if (empty($notes)) {
            return null;
        }

        return round(array_sum($notes) / count($notes), 1);
    }
}