import React, { useState } from 'react';
// ============================================
// WIDGET BUDGET
// Affiche : barre de progression budget total / depense
// Pour l'instant : valeurs en dur (a brancher sur API plus tard)
// ============================================
function WidgetBudget() {
    // Donnees en dur pour l'instant
    // Plus tard : recuperees depuis l'API (table budgets a creer)
    const [budgetTotal] = useState(80000);
    const [depense] = useState(32000);
    const pourcentage = Math.round((depense / budgetTotal) * 100);
    const restant = budgetTotal - depense;
    // Couleur de la barre selon le pourcentage
    const couleurBarre = pourcentage > 90 ? 'bg-rouge-occupe'
        : pourcentage > 70 ? 'bg-orange-attention'
        : 'bg-vert-succes';
    return (
        <div className="bg-white border border-gris-bordure rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-titre text-lg text-charbon">Budget</h3>
                <span className="text-xs text-gris-texte">{pourcentage}% utilise</span>
            </div>
            {/* Barre de progression */}
            <div className="w-full bg-gray-100 rounded-full h-3 mb-4 overflow-hidden">
                <div
                    className={`h-full ${couleurBarre} rounded-full transition-all`}
                    style={{ width: `${Math.min(pourcentage, 100)}%` }}
                ></div>
            </div>
            {/* Chiffres */}
            <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                    <p className="text-xs text-gris-texte mb-1">Depense</p>
                    <p className="font-medium text-charbon text-sm">
                        {depense.toLocaleString()} MAD
                    </p>
                </div>
                <div className="border-x border-gris-bordure">
                    <p className="text-xs text-gris-texte mb-1">Restant</p>
                    <p className="font-medium text-vert-succes text-sm">
                        {restant.toLocaleString()} MAD
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gris-texte mb-1">Total</p>
                    <p className="font-medium text-charbon text-sm">
                        {budgetTotal.toLocaleString()} MAD
                    </p>
                </div>
            </div>
        </div>
    );
}
export default WidgetBudget;