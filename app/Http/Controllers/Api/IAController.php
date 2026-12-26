<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ChatRequest;
use App\Services\GeminiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class IAController extends Controller
{
    private GeminiService $geminiService;

    public function __construct(GeminiService $geminiService)
    {
        $this->geminiService = $geminiService;
    }

    // ============================================
    // POST /api/ia/chat
    // L'utilisateur envoie un message au chatbot WeddingBot
    //
    // Body :
    // - message : le texte de l'utilisateur
    // - session_id : (optionnel) pour continuer une conversation existante
    //
    // Si l'utilisateur n'est pas connecté, on lui répond quand même
    // (mode visiteur) — la conversation est sauvegardée avec user_id = null
    // ============================================
    public function chat(ChatRequest $request): JsonResponse
    {
        $user = $request->user(); // peut être null si visiteur anonyme
        $userId = $user ? $user->id : null;

        $resultat = $this->geminiService->envoyerMessage(
            $request->validated()['message'],
            $userId,
            $request->validated()['session_id'] ?? null
        );

        return response()->json([
            'reponse' => $resultat['reponse'],
            'session_id' => $resultat['session_id'],
        ]);
    }

    // ============================================
    // GET /api/ia/conversations/{sessionId}
    // Récupère l'historique d'une conversation
    // (utile pour réafficher la conversation quand l'utilisateur revient)
    // ============================================
    public function getConversation(string $sessionId): JsonResponse
    {
        $messages = $this->geminiService->getConversation($sessionId);

        if (empty($messages)) {
            return response()->json([
                'message' => 'Conversation introuvable',
            ], 404);
        }

        return response()->json([
            'session_id' => $sessionId,
            'messages' => $messages,
        ]);
    }
}