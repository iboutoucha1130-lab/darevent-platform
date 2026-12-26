<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ConversationIA extends Model
{
    use HasFactory;

    // Précise le nom de la table (sinon Laravel chercherait "conversation_i_a_s")
    protected $table = 'conversations_ia';

    // Désactive updated_at car la table n'a que created_at
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'session_id',
        'role',
        'contenu',
        'tokens_utilises',
        'created_at',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'tokens_utilises' => 'integer',
    ];

    // RELATIONS

    // L'utilisateur à qui appartient ce message (peut être null si anonyme)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // METHODES UTILES

    // Indique si le message vient de l'utilisateur ou de l'IA
    public function estMessageUtilisateur(): bool
    {
        return $this->role === 'user';
    }

    public function estMessageAssistant(): bool
    {
        return $this->role === 'assistant';
    }
}