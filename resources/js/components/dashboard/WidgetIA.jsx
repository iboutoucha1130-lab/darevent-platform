import React, { useState, useRef, useEffect } from 'react';
import api from '../../services/api';

// ============================================
// WIDGET ASSISTANT DAREVENT
// Mini-chatbot intégré branché sur POST /api/ia/chat
// ============================================

const SUGGESTIONS = [
    'Salle pour séminaire à Marrakech',
    'Traiteur pour un gala de 150 pers.',
    'Budget moyen pour une réception',
];

function WidgetIA({ onClose }) {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            contenu: 'Bonjour ! Je suis l’assistant DarEvent. Je vous aide à trouver les meilleures salles, traiteurs et packs pour vos événements professionnels ou privés au Maroc.',
        },
    ]);
    const [input, setInput] = useState('');
    const [chargement, setChargement] = useState(false);
    const [sessionId, setSessionId] = useState(null);

    const zoneMessages = useRef(null);

    useEffect(() => {
        if (zoneMessages.current) {
            zoneMessages.current.scrollTop = zoneMessages.current.scrollHeight;
        }
    }, [messages]);

    const envoyerMessage = async (texte) => {
        const messageUtilisateur = texte.trim();
        if (!messageUtilisateur || chargement) return;

        setInput('');
        setMessages(prev => [...prev, { role: 'user', contenu: messageUtilisateur }]);
        setChargement(true);

        try {
            const payload = { message: messageUtilisateur };
            if (sessionId) payload.session_id = sessionId;

            const response = await api.post('/ia/chat', payload);

            if (response.data.session_id && !sessionId) {
                setSessionId(response.data.session_id);
            }

            setMessages(prev => [
                ...prev,
                { role: 'assistant', contenu: response.data.reponse },
            ]);
        } catch (err) {
            console.error('Erreur chat IA :', err);
            setMessages(prev => [
                ...prev,
                {
                    role: 'assistant',
                    contenu: 'Désolé, je rencontre un problème technique. Réessayez dans un moment.',
                },
            ]);
        }

        setChargement(false);
    };

    const envoyer = (e) => {
        e.preventDefault();
        envoyerMessage(input);
    };

    return (
        <div className="bg-white border border-de-border rounded-lg overflow-hidden flex flex-col h-[460px]">

            {/* En-tête */}
            <div className="bg-de-dark text-white px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-de-primary flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                        </svg>
                    </div>
                    <div className="min-w-0">
                        <h3 className="font-titre font-bold text-sm text-white leading-tight">
                            Assistant DarEvent
                        </h3>
                        <p className="text-xs text-[#CBD5E1]">
                            Conseiller événementiel IA
                        </p>
                    </div>
                </div>
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 rounded-md text-[#CBD5E1] hover:text-white hover:bg-de-dark-muted flex items-center justify-center transition-colors shrink-0"
                        aria-label="Fermer l'assistant DarEvent"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Zone messages */}
            <div
                ref={zoneMessages}
                className="flex-1 overflow-y-auto p-4 space-y-3 bg-white"
            >
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                                msg.role === 'user'
                                    ? 'bg-de-primary text-white rounded-br-sm'
                                    : 'bg-de-bg-muted border border-de-border text-de-heading rounded-bl-sm'
                            }`}
                        >
                            {msg.contenu.split('\n').map((ligne, i) => (
                                <p key={i} className={i > 0 ? 'mt-2' : ''}>
                                    {ligne}
                                </p>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Suggestions rapides au démarrage */}
                {messages.length === 1 && !chargement && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                        {SUGGESTIONS.map((s) => (
                            <button
                                key={s}
                                type="button"
                                onClick={() => envoyerMessage(s)}
                                className="text-xs font-medium bg-de-primary-soft text-de-primary-hover border border-de-primary/40 hover:bg-de-primary hover:text-white px-2.5 py-1 rounded-full transition-colors"
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                )}

                {chargement && (
                    <div className="flex justify-start">
                        <div className="bg-de-bg-muted border border-de-border rounded-lg rounded-bl-sm px-3.5 py-2 text-sm text-de-text-muted">
                            <span className="inline-block animate-pulse">Assistant DarEvent rédige...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Formulaire */}
            <form onSubmit={envoyer} className="border-t border-de-border bg-de-bg-muted p-3 flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Posez votre question..."
                    disabled={chargement}
                    className="flex-1 min-w-0 bg-white border border-de-border-strong rounded-md px-3 py-2 text-sm text-de-heading placeholder:text-de-text-muted focus:outline-none focus:border-de-primary disabled:opacity-50"
                />
                <button
                    type="submit"
                    disabled={chargement || !input.trim()}
                    className="shrink-0 bg-de-primary text-white px-4 py-2 rounded-md text-sm font-titre font-semibold hover:bg-de-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Envoyer
                </button>
            </form>
        </div>
    );
}

export default WidgetIA;
