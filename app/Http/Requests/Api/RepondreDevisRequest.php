<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class RepondreDevisRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'montant_propose' => ['required', 'numeric', 'min:0'],
            'reponse_prestataire' => ['required', 'string', 'min:20', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'montant_propose.required' => 'Le montant proposé est obligatoire.',
            'montant_propose.numeric' => 'Le montant doit être un nombre.',
            'reponse_prestataire.required' => 'Une réponse écrite est obligatoire.',
            'reponse_prestataire.min' => 'La réponse doit faire au moins 20 caractères.',
        ];
    }
}