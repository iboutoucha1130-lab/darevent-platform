import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

// ============================================
// WIDGET COMPTE A REBOURS
// Affiche : J-XX jours avant le mariage
// Utilise la date_mariage du user connecte
// ============================================

function WidgetCompteARebours() {
    const { user } = useAuth();

    // Calculer le nombre de jours restants
    const calculerJoursRestants = () => {
        if (!user?.date_mariage) return null;

        const aujourdhui = new Date();
        const dateMariage = new Date(user.date_mariage);
        const diffMs = dateMariage - aujourdhui;
        const diffJours = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

        return diffJours;
    };

    const jours = calculerJoursRestants();

    // Formater la date pour affichage
    const formaterDate = (dateStr) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <div className="bg-gradient-to-br from-de-dark to-de-dark-muted text-ivoire rounded-xl p-8">
            <p className="text-xs uppercase tracking-wide opacity-70 mb-3">
                Le grand jour
            </p>

            {jours === null ? (
                <>
                    <p className="font-titre text-2xl mb-2">Date a definir</p>
                    <p className="text-sm opacity-80">
                        Renseignez la date de votre événement dans les paramètres pour activer le compte à rebours.
                    </p>
                </>
            ) : jours < 0 ? (
                <>
                    <p className="font-titre text-2xl mb-2">Felicitations !</p>
                    <p className="text-sm opacity-80">
                        Votre événement était le {formaterDate(user.date_mariage)}.
                    </p>
                </>
            ) : jours === 0 ? (
                <>
                    <p className="font-titre text-5xl mb-2">Aujourd'hui !</p>
                    <p className="text-sm opacity-80">
                        Profitez de chaque instant.
                    </p>
                </>
            ) : (
                <>
                    <div className="flex items-baseline gap-2">
                        <p className="font-titre text-6xl">J-{jours}</p>
                    </div>
                    <p className="text-sm opacity-80 mt-2">
                        avant le {formaterDate(user.date_mariage)}
                    </p>
                </>
            )}
        </div>
    );
}

export default WidgetCompteARebours;