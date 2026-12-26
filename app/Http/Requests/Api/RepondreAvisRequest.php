<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class RepondreAvisRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'reponse_prestataire' => ['required', 'string', 'min:10', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'reponse_prestataire.required' => 'La réponse est obligatoire.',
            'reponse_prestataire.min' => 'La réponse doit faire au moins 10 caractères.',
        ];
    }
}