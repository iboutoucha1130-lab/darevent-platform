import React, { useState } from 'react';
import EnTete from './EnTete';
import PiedDePage from './PiedDePage';
import WidgetIA from '../dashboard/WidgetIA';

function Layout({ children }) {
    const [chatOuvert, setChatOuvert] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-de-bg text-de-text">
            <EnTete />

            <main className="flex-1">
                {children}
            </main>

            <PiedDePage />

            {/* ===== ASSISTANT DAREVENT FLOTTANT ===== */}
            <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
                {chatOuvert && (
                    <div className="w-[calc(100vw-2.5rem)] max-w-[370px] shadow-de-card-hover rounded-lg overflow-hidden border border-de-border">
                        <WidgetIA onClose={() => setChatOuvert(false)} />
                    </div>
                )}

                <button
                    type="button"
                    onClick={() => setChatOuvert(!chatOuvert)}
                    className="w-14 h-14 rounded-full bg-de-primary text-white shadow-[0_6px_18px_rgba(200,30,81,0.35)] flex items-center justify-center hover:bg-de-primary-hover transition-colors"
                    title="Assistant DarEvent — Conseils pour votre événement"
                    aria-label={chatOuvert ? "Fermer l'assistant DarEvent" : "Ouvrir l'assistant DarEvent"}
                >
                    {chatOuvert ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5m-9 6l1.8-3.6A7.96 7.96 0 014 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8a7.96 7.96 0 01-3.6-.86L4 20z" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}

export default Layout;
