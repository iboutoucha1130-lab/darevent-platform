<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreSalleRequest extends FormRequest
{
    // L'autorisation se fait via le middleware EnsurePrestataireRole
    // Donc ici on autorise tout (la garde a déjà filtré)
    public function authorize(): bool
    {
        return true;
    }

    // Règles de validation pour la création d'une salle
    public function rules(): array
    {
        return [
            // Champs du prestataire (table prestataires)
            'nom_etablissement' => ['required', 'string', 'max:150'],
            'description' => ['required', 'string'],
            'ville_principale' => ['required', 'string', 'max:100'],
            'adresse' => ['required', 'string', 'max:255'],
            'annee_creation' => ['nullable', 'integer', 'min:1900', 'max:' . date('Y')],

            // Champs spécifiques à la salle (table salles)
            'quartier' => ['required', 'string', 'max:100'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'capacite_min' => ['required', 'integer', 'min:1'],
            'capacite_max' => ['required', 'integer', 'gte:capacite_min'],
            'prix_journee' => ['nullable', 'numeric', 'min:0'],
            'prix_soiree' => ['nullable', 'numeric', 'min:0'],
            'prix_weekend' => ['nullable', 'numeric', 'min:0'],
            'nb_parking' => ['nullable', 'integer', 'min:0'],
            'services_inclus' => ['nullable', 'array'],
            'traiteur_libre' => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nom_etablissement.required' => 'Le nom de l\'établissement est obligatoire.',
            'description.required' => 'Une description est obligatoire.',
            'ville_principale.required' => 'La ville est obligatoire.',
            'adresse.required' => 'L\'adresse est obligatoire.',
            'quartier.required' => 'Le quartier est obligatoire.',
            'latitude.required' => 'La latitude est obligatoire.',
            'longitude.required' => 'La longitude est obligatoire.',
            'capacite_min.required' => 'La capacité minimum est obligatoire.',
            'capacite_max.required' => 'La capacité maximum est obligatoire.',
            'capacite_max.gte' => 'La capacité maximum doit être supérieure ou égale à la capacité minimum.',
        ];
    }
}