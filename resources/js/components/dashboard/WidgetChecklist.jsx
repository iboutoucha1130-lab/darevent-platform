import React, { useState, useEffect } from 'react';

const TACHES_DEFAUT = [
    { id: 1, texte: 'Définir la date de l\'événement', termine: true },
    { id: 2, texte: 'Choisir et reserver la salle', termine: true },
    { id: 3, texte: 'Selectionner le traiteur', termine: false },
    { id: 4, texte: 'Envoyer les invitations', termine: false },
    { id: 5, texte: 'Reserver le photographe', termine: false },
    { id: 6, texte: 'Choisir les tenues', termine: false },
];

function WidgetChecklist() {
    // Au montage : lire localStorage, sinon utiliser les taches par defaut
    const [taches, setTaches] = useState(() => {
        try {
            const sauvegarde = localStorage.getItem('marocwedding_checklist');
            return sauvegarde ? JSON.parse(sauvegarde) : TACHES_DEFAUT;
        } catch {
            return TACHES_DEFAUT;
        }
    });

    // A chaque changement de taches : sauvegarder dans localStorage
    useEffect(() => {
        localStorage.setItem('marocwedding_checklist', JSON.stringify(taches));
    }, [taches]);

    const basculer = (id) => {
        setTaches(taches.map(t =>
            t.id === id ? { ...t, termine: !t.termine } : t
        ));
    };

    const nbTermines = taches.filter(t => t.termine).length;
    const pourcentage = Math.round((nbTermines / taches.length) * 100);

    return (
        <div className="bg-white border border-gris-bordure rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-titre text-lg text-charbon">Checklist</h3>
                <span className="text-xs text-gris-texte">
                    {nbTermines} / {taches.length} ({pourcentage}%)
                </span>
            </div>

            <ul className="space-y-2">
                {taches.map(tache => (
                    <li key={tache.id}>
                        <button
                            onClick={() => basculer(tache.id)}
                            className="w-full flex items-center gap-3 text-left p-2 hover:bg-de-bg-muted rounded-lg transition-colors"
                        >
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                                tache.termine
                                    ? 'bg-de-primary border-de-primary text-white'
                                    : 'border-gris-bordure'
                            }`}>
                                {tache.termine && <span className="text-xs">&#10003;</span>}
                            </div>
                            <span className={`text-sm ${
                                tache.termine
                                    ? 'text-gris-texte line-through'
                                    : 'text-charbon'
                            }`}>
                                {tache.texte}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default WidgetChecklist;