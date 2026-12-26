<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreAvisRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'prestataire_id' => ['required', 'integer', 'exists:prestataires,id'],
            'note_globale' => ['required', 'integer', 'min:1', 'max:5'],
            'note_qualite' => ['nullable', 'integer', 'min:1', 'max:5'],
            'note_ponctualite' => ['nullable', 'integer', 'min:1', 'max:5'],
            'note_service' => ['nullable', 'integer', 'min:1', 'max:5'],
            'note_qualite_prix' => ['nullable', 'integer', 'min:1', 'max:5'],
            'commentaire' => ['required', 'string', 'min:20', 'max:2000'],
            'date_evenement' => ['nullable', 'date', 'before_or_equal:today'],
        ];
    }

    public function messages(): array
    {
        return [
            'prestataire_id.required' => 'L\'identifiant du prestataire est obligatoire.',
            'prestataire_id.exists' => 'Ce prestataire n\'existe pas.',
            'note_globale.required' => 'La note globale est obligatoire.',
            'note_globale.min' => 'La note doit être entre 1 et 5.',
            'note_globale.max' => 'La note doit être entre 1 et 5.',
            'commentaire.required' => 'Un commentaire est obligatoire.',
            'commentaire.min' => 'Le commentaire doit faire au moins 20 caractères.',
            'commentaire.max' => 'Le commentaire ne peut pas dépasser 2000 caractères.',
            'date_evenement.before_or_equal' => 'La date du mariage ne peut pas être dans le futur.',
        ];
    }
}