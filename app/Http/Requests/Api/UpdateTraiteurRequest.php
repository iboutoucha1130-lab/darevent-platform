<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTraiteurRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nom_etablissement' => ['sometimes', 'string', 'max:150'],
            'description' => ['sometimes', 'string'],
            'ville_principale' => ['sometimes', 'string', 'max:100'],
            'adresse' => ['sometimes', 'string', 'max:255'],
            'annee_creation' => ['sometimes', 'nullable', 'integer', 'min:1900', 'max:' . date('Y')],

            'type_cuisine' => ['sometimes', 'string', 'max:100'],
            'min_personnes' => ['sometimes', 'integer', 'min:1'],
            'ratio_service' => ['sometimes', 'nullable', 'string', 'max:20'],
            'zones_couverture' => ['sometimes', 'nullable', 'array'],
            'options_speciales' => ['sometimes', 'nullable', 'array'],
            'delai_min_jours' => ['sometimes', 'nullable', 'integer', 'min:1'],
        ];
    }
}