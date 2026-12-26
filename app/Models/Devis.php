<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Devis extends Model
{
    use HasFactory;

    // Précise le nom de la table (sinon Laravel chercherait "devises")
    protected $table = 'devis';

    protected $fillable = [
        'couple_id',
        'prestataire_id',
        'formule_id',
        'date_evenement',
        'nb_invites',
        'lieu_prestation',
        'message',
        'montant_estime',
        'montant_propose',
        'statut',
        'reponse_prestataire',
        'date_reponse',
    ];

    protected $casts = [
        'date_evenement' => 'date',
        'date_reponse' => 'datetime',
        'nb_invites' => 'integer',
        'montant_estime' => 'decimal:2',
        'montant_propose' => 'decimal:2',
    ];

    // RELATIONS

    // Le couple qui a fait la demande
    public function couple()
    {
        return $this->belongsTo(User::class, 'couple_id');
    }

    // Le prestataire qui a reçu la demande
    public function prestataire()
    {
        return $this->belongsTo(Prestataire::class);
    }

    // La formule éventuellement demandée (pour les traiteurs)
    public function formule()
    {
        return $this->belongsTo(Formule::class);
    }

    // METHODES UTILES — vérification rapide du statut

    public function estEnAttente(): bool
    {
        return $this->statut === 'en_attente';
    }

    public function estAccepte(): bool
    {
        return $this->statut === 'accepte';
    }

    public function estRefuse(): bool
    {
        return $this->statut === 'refuse';
    }

    public function aRepondu(): bool
    {
        return in_array($this->statut, ['repondu', 'accepte', 'refuse']);
    }
}