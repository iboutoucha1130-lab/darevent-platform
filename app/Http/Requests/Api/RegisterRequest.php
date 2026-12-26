<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    // Autorise toute personne à faire une inscription (pas besoin d'être connecté)
    public function authorize(): bool
    {
        return true;
    }

    // Règles de validation pour l'inscription
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'prenom' => ['nullable', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role' => ['required', 'in:couple,prestataire'],
            'telephone' => ['nullable', 'string', 'max:20'],
            'ville' => ['nullable', 'string', 'max:100'],
            'date_mariage' => ['nullable', 'date', 'after:today'],
            'prenom_conjoint' => ['nullable', 'string', 'max:100'],
        ];
    }

    // Messages d'erreur en français
    public function messages(): array
    {
        return [
            'name.required' => 'Le nom est obligatoire.',
            'email.required' => 'L\'adresse email est obligatoire.',
            'email.email' => 'L\'adresse email n\'est pas valide.',
            'email.unique' => 'Cette adresse email est déjà utilisée.',
            'password.required' => 'Le mot de passe est obligatoire.',
            'password.min' => 'Le mot de passe doit contenir au moins 8 caractères.',
            'password.confirmed' => 'Les mots de passe ne correspondent pas.',
            'role.required' => 'Le rôle est obligatoire.',
            'role.in' => 'Le rôle doit être "couple" ou "prestataire".',
            'date_mariage.after' => 'La date du mariage doit être dans le futur.',
        ];
    }
}