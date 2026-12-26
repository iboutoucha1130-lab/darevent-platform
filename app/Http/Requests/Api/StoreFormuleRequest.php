<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreFormuleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nom' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string'],
            'prix_par_personne' => ['required', 'numeric', 'min:0'],
            'type' => ['required', 'in:cocktail,diner_traditionnel,gastronomique,buffet,pack_inclus'],
            'contenu' => ['nullable', 'array'],
            'contenu.*' => ['string'],
            'duree_minutes' => ['nullable', 'integer', 'min:1'],
            'min_personnes' => ['required', 'integer', 'min:1'],
            'ordre_affichage' => ['nullable', 'integer', 'min:0'],
            'actif' => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nom.required' => 'Le nom de la formule est obligatoire.',
            'prix_par_personne.required' => 'Le prix par personne est obligatoire.',
            'prix_par_personne.numeric' => 'Le prix doit être un nombre.',
            'type.required' => 'Le type de formule est obligatoire.',
            'type.in' => 'Le type doit être : cocktail, diner_traditionnel, gastronomique, buffet ou pack_inclus.',
            'min_personnes.required' => 'Le minimum de personnes est obligatoire.',
        ];
    }
}