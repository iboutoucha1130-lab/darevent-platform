<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreDevisRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'prestataire_id' => ['required', 'integer', 'exists:prestataires,id'],
            'formule_id' => ['nullable', 'integer', 'exists:formules,id'],
            'date_evenement' => ['required', 'date', 'after:today'],
            'nb_invites' => ['required', 'integer', 'min:1'],
            'lieu_prestation' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'min:20', 'max:2000'],
            'montant_estime' => ['nullable', 'numeric', 'min:0'],
        ];
    }

    public function messages(): array
    {
        return [
            'prestataire_id.required' => 'L\'identifiant du prestataire est obligatoire.',
            'prestataire_id.exists' => 'Ce prestataire n\'existe pas.',
            'formule_id.exists' => 'Cette formule n\'existe pas.',
            'date_evenement.required' => 'La date de l\'événement est obligatoire.',
            'date_evenement.after' => 'La date de l\'événement doit être dans le futur.',
            'nb_invites.required' => 'Le nombre d\'invités est obligatoire.',
            'message.required' => 'Un message est obligatoire.',
            'message.min' => 'Le message doit faire au moins 20 caractères.',
        ];
    }
}