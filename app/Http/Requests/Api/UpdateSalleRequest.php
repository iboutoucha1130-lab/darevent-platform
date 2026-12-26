<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSalleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    // Pour la mise à jour, tous les champs sont optionnels
    // (le user peut ne modifier qu'un seul champ)
    public function rules(): array
    {
        return [
            'nom_etablissement' => ['sometimes', 'string', 'max:150'],
            'description' => ['sometimes', 'string'],
            'ville_principale' => ['sometimes', 'string', 'max:100'],
            'adresse' => ['sometimes', 'string', 'max:255'],
            'annee_creation' => ['sometimes', 'nullable', 'integer', 'min:1900', 'max:' . date('Y')],

            'quartier' => ['sometimes', 'string', 'max:100'],
            'latitude' => ['sometimes', 'numeric', 'between:-90,90'],
            'longitude' => ['sometimes', 'numeric', 'between:-180,180'],
            'capacite_min' => ['sometimes', 'integer', 'min:1'],
            'capacite_max' => ['sometimes', 'integer', 'gte:capacite_min'],
            'prix_journee' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'prix_soiree' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'prix_weekend' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'nb_parking' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'services_inclus' => ['sometimes', 'nullable', 'array'],
            'traiteur_libre' => ['sometimes', 'boolean'],
        ];
    }
}