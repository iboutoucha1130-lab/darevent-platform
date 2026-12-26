import React from 'react';

// ============================================
// STATS CARTES (4 cartes en haut du dashboard prestataire)
// Affiche les KPI principaux : vues, devis recus, taux reponse, note
//
// Props :
// - prestataire : l'objet prestataire (avec note_moyenne, nb_vues)
// - statsDevis : { total, en_attente, acceptes }
// ============================================

function StatsCartes({ prestataire, statsDevis }) {

    // Calculer le taux de reponse (devis non en_attente / devis total)
    const calculerTauxReponse = () => {
        if (!statsDevis || statsDevis.total === 0) return 0;
        const repondus = statsDevis.total - (statsDevis.en_attente || 0);
        return Math.round((repondus / statsDevis.total) * 100);
    };

    const cartes = [
        {
            label: 'Vues du profil',
            valeur: prestataire?.nb_vues || 0,
            unite: '',
            couleur: 'text-de-primary',
        },
        {
            label: 'Devis recus',
            valeur: statsDevis?.total || 0,
            unite: '',
            couleur: 'text-de-primary',
        },
        {
            label: 'Taux de reponse',
            valeur: calculerTauxReponse(),
            unite: '%',
            couleur: 'text-de-primary-hover',
        },
        {
            label: 'Note moyenne',
            valeur: prestataire?.note_moyenne ? parseFloat(prestataire.note_moyenne).toFixed(1) : '-',
            unite: prestataire?.note_moyenne ? '/5' : '',
            couleur: 'text-de-primary',
        },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cartes.map((carte, idx) => (
                <div
                    key={idx}
                    className="bg-white border border-gris-bordure rounded-xl p-5"
                >
                    <p className="text-xs text-gris-texte uppercase tracking-wide mb-2">
                        {carte.label}
                    </p>
                    <p className={`font-titre text-3xl ${carte.couleur}`}>
                        {carte.valeur}
                        {carte.unite && (
                            <span className="text-sm text-gris-texte ml-1">{carte.unite}</span>
                        )}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default StatsCartes;