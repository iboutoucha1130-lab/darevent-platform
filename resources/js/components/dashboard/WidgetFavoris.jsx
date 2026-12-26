import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

// ============================================
// WIDGET FAVORIS
// Affiche : 3 derniers favoris du couple connecte
// Branche sur /api/favoris
// ============================================

function WidgetFavoris() {
    const [favoris, setFavoris] = useState([]);
    const [chargement, setChargement] = useState(true);

    useEffect(() => {
        api.get('/favoris')
            .then(response => {
                // L'API renvoie soit { favoris: [...] } soit directement [...]
                const liste = response.data.favoris || response.data.data || response.data || [];
                setFavoris(Array.isArray(liste) ? liste : []);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement favoris :', err);
                setChargement(false);
            });
    }, []);

    return (
        <div className="bg-white border border-gris-bordure rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-titre text-lg text-charbon">Mes favoris</h3>
                <Link to="/favoris" className="text-xs text-de-primary hover:text-de-primary-hover">
                    Tout voir
                </Link>
            </div>

            {chargement ? (
                <p className="text-sm text-gris-texte text-center py-6">Chargement...</p>
            ) : favoris.length === 0 ? (
                <div className="text-center py-6">
                    <p className="text-sm text-gris-texte mb-3">
                        Aucun favori pour l'instant
                    </p>
                    <Link
                        to="/salles"
                        className="text-sm text-de-primary hover:text-de-primary-hover font-medium"
                    >
                        Decouvrir des salles &rarr;
                    </Link>
                </div>
            ) : (
                <ul className="space-y-3">
                    {favoris.slice(0, 3).map(fav => (
                        <li key={fav.id} className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-de-primary to-de-primary-hover flex-shrink-0"></div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-charbon truncate">
                                    {fav.prestataire?.nom_etablissement || 'Prestataire'}
                                </p>
                                <p className="text-xs text-gris-texte capitalize">
                                    {fav.type || fav.prestataire?.type}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default WidgetFavoris;