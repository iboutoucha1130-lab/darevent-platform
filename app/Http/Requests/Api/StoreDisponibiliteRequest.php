<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreDisponibiliteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'date' => ['required', 'date', 'after_or_equal:today'],
            'statut' => ['required', 'in:libre,bloque'],
            'note' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'date.required' => 'La date est obligatoire.',
            'date.after_or_equal' => 'La date ne peut pas être dans le passé.',
            'statut.required' => 'Le statut est obligatoire.',
            'statut.in' => 'Le statut doit être "libre" ou "bloque". Le statut "reserve" est géré automatiquement par les devis.',
        ];
    }
}