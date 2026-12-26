import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import WidgetCompteARebours from '../components/dashboard/WidgetCompteARebours';
import WidgetBudget from '../components/dashboard/WidgetBudget';
import WidgetChecklist from '../components/dashboard/WidgetChecklist';
import WidgetFavoris from '../components/dashboard/WidgetFavoris';
import WidgetDevis from '../components/dashboard/WidgetDevis';
import WidgetIA from '../components/dashboard/WidgetIA';

// ============================================
// DASHBOARD COUPLE COMPLET
// 6 widgets : compte a rebours, budget, checklist, favoris, devis, WeddingBot
// ============================================

function DashboardCouple() {
    const { user } = useAuth();

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            {/* En-tete */}
            <div className="mb-10">
                <h1 className="font-titre text-4xl text-charbon mb-2">
                    Bienvenue {user?.prenom}
                    {user?.prenom_conjoint && ` & ${user.prenom_conjoint}`}
                </h1>
                <p className="text-gris-texte">
                    Votre espace pour organiser votre événement en toute sérénité.
                </p>
            </div>

            {/* Grille de widgets */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Colonne gauche (1/3) : compte a rebours + favoris + devis */}
                <div className="lg:col-span-1 space-y-6">
                    <WidgetCompteARebours />
                    <WidgetFavoris />
                    <WidgetDevis />
                </div>

                {/* Colonne droite (2/3) : budget + checklist + WeddingBot */}
                <div className="lg:col-span-2 space-y-6">
                    <WidgetBudget />
                    <WidgetChecklist />
                    <WidgetIA />
                </div>

            </div>

        </div>
    );
}

export default DashboardCouple;