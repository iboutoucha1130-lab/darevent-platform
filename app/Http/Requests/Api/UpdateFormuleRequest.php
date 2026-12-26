<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class UpdateFormuleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nom' => ['sometimes', 'string', 'max:150'],
            'description' => ['sometimes', 'nullable', 'string'],
            'prix_par_personne' => ['sometimes', 'numeric', 'min:0'],
            'type' => ['sometimes', 'in:cocktail,diner_traditionnel,gastronomique,buffet,pack_inclus'],
            'contenu' => ['sometimes', 'nullable', 'array'],
            'contenu.*' => ['string'],
            'duree_minutes' => ['sometimes', 'nullable', 'integer', 'min:1'],
            'min_personnes' => ['sometimes', 'integer', 'min:1'],
            'ordre_affichage' => ['sometimes', 'integer', 'min:0'],
            'actif' => ['sometimes', 'boolean'],
        ];
    }
}