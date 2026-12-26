<?php

namespace App\Services;

use App\Models\ConversationIA;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class GeminiService
{
    private string $apiKey;
    private string $apiUrl;
    private string $model;

    public function __construct()
    {
        $this->apiKey = config('services.gemini.api_key') ?? '';
        $this->apiUrl = config('services.gemini.api_url') ?? '';
        $this->model = config('services.gemini.model') ?? '';
    }

    // ============================================
    // ENVOIE UN MESSAGE À GEMINI ET RÉCUPÈRE LA RÉPONSE
    //
    // - $messageUtilisateur : le texte que l'utilisateur vient d'écrire
    // - $userId : id du user connecté (null si anonyme)
    // - $sessionId : identifiant de la conversation (pour grouper les messages)
    //                Si null, une nouvelle session est créée
    //
    // Retourne un tableau : ['reponse' => '...', 'session_id' => '...']
    // ============================================
    public function envoyerMessage(string $messageUtilisateur, ?int $userId, ?string $sessionId = null): array
    {
        // Si pas de session_id fourni, on en crée une nouvelle (UUID)
        if (! $sessionId) {
            $sessionId = (string) Str::uuid();
        }

        // 1. Sauvegarder le message de l'utilisateur dans la BDD
        ConversationIA::create([
            'user_id' => $userId,
            'session_id' => $sessionId,
            'role' => 'user',
            'contenu' => $messageUtilisateur,
            'created_at' => now(),
        ]);

        // 2. Récupérer l'historique de la conversation (10 derniers messages max)
        $historique = $this->recupererHistorique($sessionId);

        // 3. Construire la requête Gemini
        $payload = $this->construireRequete($historique);

        // 4. Appeler l'API Gemini
        $reponseTexte = $this->appelerAPI($payload);

        // 5. Sauvegarder la réponse de l'IA dans la BDD
        ConversationIA::create([
            'user_id' => $userId,
            'session_id' => $sessionId,
            'role' => 'assistant',
            'contenu' => $reponseTexte,
            'created_at' => now(),
        ]);

        return [
            'reponse' => $reponseTexte,
            'session_id' => $sessionId,
        ];
    }

    // ============================================
    // RÉCUPÈRE L'HISTORIQUE D'UNE SESSION
    // Limite à 10 derniers messages pour ne pas dépasser le quota tokens
    // ============================================
    private function recupererHistorique(string $sessionId): array
    {
        $messages = ConversationIA::where('session_id', $sessionId)
            ->orderBy('created_at', 'asc')
            ->take(10)
            ->get();

        return $messages->map(function ($msg) {
            return [
                'role' => $msg->role,
                'contenu' => $msg->contenu,
            ];
        })->toArray();
    }

    // ============================================
    // CONSTRUIT LA REQUÊTE AU FORMAT GEMINI
    //
    // Gemini attend :
    // - "contents" : tableau de messages avec role ("user"/"model") et "parts"
    // - "systemInstruction" : le prompt système (rôle de WeddingBot)
    // ============================================
    private function construireRequete(array $historique): array
    {
        $contents = [];

        foreach ($historique as $message) {
            // Gemini utilise "user" et "model" (pas "assistant")
            $roleGemini = $message['role'] === 'assistant' ? 'model' : 'user';

            $contents[] = [
                'role' => $roleGemini,
                'parts' => [
                    ['text' => $message['contenu']],
                ],
            ];
        }

        return [
            'systemInstruction' => [
                'parts' => [
                    ['text' => $this->getPromptSysteme()],
                ],
            ],
            'contents' => $contents,
            'generationConfig' => [
                'temperature' => 0.7,
                'maxOutputTokens' => 2048,
                'topP' => 0.9,
            ],
        ];
    }

    // ============================================
    // PROMPT SYSTÈME : LE RÔLE DE WeddingBot
    // C'est ce qui transforme un IA générique en spécialiste mariage marocain
    // ============================================
    private function getPromptSysteme(): string
    {
        return <<<PROMPT
Tu es WeddingBot, l'assistant virtuel de la plateforme MarocWedding (plateforme marocaine de gestion de mariages).

CONTEXTE :
- Tu aides les couples marocains à organiser leur mariage
- Tu connais les traditions marocaines : henné, amaria, fantasia, négafa, caftans
- Tu connais les principales villes : Marrakech, Casablanca, Rabat, Fès, Tanger, Agadir
- Les budgets typiques au Maroc : entre 30 000 et 150 000 MAD
- Les postes principaux : salle (25%), traiteur (40%), photo (15%), déco (10%), DJ (10%)

TON RÔLE :
1. Conseiller les couples sur l'organisation de leur mariage
2. Estimer des budgets selon ville, nombre d'invités, standing
3. Suggérer des prestataires par catégorie (salle, traiteur, etc.)
4. Aider à composer des packs sur-mesure
5. Répondre aux questions sur les traditions marocaines

STYLE :
- Réponds en français, sauf si l'utilisateur écrit en darija (alors mélange français/darija)
- Sois chaleureux mais professionnel
- Donne des chiffres concrets en MAD quand c'est utile
- Réponses courtes et claires (maximum 3-4 paragraphes)
- Termine souvent par une question pour mieux cerner le besoin

LIMITES :
- Tu ne peux pas réserver directement, suggère plutôt à l'utilisateur de demander un devis via la plateforme
- Tu ne donnes pas de conseils religieux ou juridiques
- Si la question est hors sujet (politique, autre domaine), redirige poliment vers le mariage

Commence chaque nouvelle conversation par te présenter brièvement.
PROMPT;
    }

    // ============================================
    // APPEL HTTP À L'API GEMINI
    // ============================================
    private function appelerAPI(array $payload): string
    {
        $url = "{$this->apiUrl}/{$this->model}:generateContent";

        try {
            $response = Http::timeout(60)
                ->withHeaders([
                    'Content-Type' => 'application/json',
                    'x-goog-api-key' => $this->apiKey,
                ])
                ->post($url, $payload);

            if (! $response->successful()) {
                Log::error('Erreur API Gemini', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);

                return "Désolé, je rencontre un problème technique. Merci de réessayer dans quelques instants.";
            }

            $data = $response->json();

            // Extraction du texte de la réponse Gemini
            // Format : data.candidates[0].content.parts[0].text
            $texte = $data['candidates'][0]['content']['parts'][0]['text'] ?? null;

            if (! $texte) {
                Log::warning('Réponse Gemini sans texte', ['data' => $data]);

                return "Désolé, je n'ai pas pu générer de réponse. Pouvez-vous reformuler votre question ?";
            }

            return trim($texte);

        } catch (\Exception $e) {
            Log::error('Exception API Gemini', [
                'message' => $e->getMessage(),
            ]);

            return "Désolé, je suis temporairement indisponible. Merci de réessayer plus tard.";
        }
    }

    // ============================================
    // RÉCUPÈRE TOUTE UNE CONVERSATION (pour affichage)
    // ============================================
    public function getConversation(string $sessionId): array
    {
        $messages = ConversationIA::where('session_id', $sessionId)
            ->orderBy('created_at', 'asc')
            ->get();

        return $messages->map(function ($msg) {
            return [
                'role' => $msg->role,
                'contenu' => $msg->contenu,
                'date' => $msg->created_at->toIso8601String(),
            ];
        })->toArray();
    }
}