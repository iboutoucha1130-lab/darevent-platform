<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreTraiteurRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // Champs du prestataire (table prestataires)
            'nom_etablissement' => ['required', 'string', 'max:150'],
            'description' => ['required', 'string'],
            'ville_principale' => ['required', 'string', 'max:100'],
            'adresse' => ['required', 'string', 'max:255'],
            'annee_creation' => ['nullable', 'integer', 'min:1900', 'max:' . date('Y')],

            // Champs spécifiques au traiteur (table traiteurs)
            'type_cuisine' => ['required', 'string', 'max:100'],
            'min_personnes' => ['required', 'integer', 'min:1'],
            'ratio_service' => ['nullable', 'string', 'max:20'],
            'zones_couverture' => ['nullable', 'array'],
            'zones_couverture.*.ville' => ['required_with:zones_couverture', 'string'],
            'zones_couverture.*.supplement' => ['required_with:zones_couverture', 'numeric', 'min:0'],
            'options_speciales' => ['nullable', 'array'],
            'options_speciales.*' => ['string'],
            'delai_min_jours' => ['nullable', 'integer', 'min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'nom_etablissement.required' => 'Le nom de l\'établissement est obligatoire.',
            'description.required' => 'Une description est obligatoire.',
            'ville_principale.required' => 'La ville est obligatoire.',
            'adresse.required' => 'L\'adresse est obligatoire.',
            'type_cuisine.required' => 'Le type de cuisine est obligatoire.',
            'min_personnes.required' => 'Le minimum de personnes est obligatoire.',
        ];
    }
}