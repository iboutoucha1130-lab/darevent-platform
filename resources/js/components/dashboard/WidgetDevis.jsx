import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

// ============================================
// WIDGET DEVIS
// Affiche : 3 derniers devis envoyes par le couple
// Branche sur /api/devis/mes-demandes
// ============================================

function WidgetDevis() {
    const [devis, setDevis] = useState([]);
    const [chargement, setChargement] = useState(true);

    useEffect(() => {
        api.get('/devis/mes-demandes')
            .then(response => {
                const liste = response.data.devis || response.data.data || response.data || [];
                setDevis(Array.isArray(liste) ? liste : []);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement devis :', err);
                setChargement(false);
            });
    }, []);

    // Formater le statut pour affichage avec couleur
    const renduStatut = (statut) => {
        const styles = {
            en_attente: 'bg-[#FFFBEB] text-[#B45309]',
            repondu: 'bg-blue-100 text-blue-700',
            accepte: 'bg-[#F0FDF4] text-vert-succes',
            refuse: 'bg-red-100 text-rouge-occupe',
        };
        const libelles = {
            en_attente: 'En attente',
            repondu: 'Reponse recue',
            accepte: 'Accepte',
            refuse: 'Refuse',
        };
        return (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${styles[statut] || 'bg-gray-100 text-gris-texte'}`}>
                {libelles[statut] || statut}
            </span>
        );
    };

    return (
        <div className="bg-white border border-gris-bordure rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-titre text-lg text-charbon">Mes demandes de devis</h3>
                <Link to="/devis" className="text-xs text-de-primary hover:text-de-primary-hover">
                    Tout voir
                </Link>
            </div>

            {chargement ? (
                <p className="text-sm text-gris-texte text-center py-6">Chargement...</p>
            ) : devis.length === 0 ? (
                <div className="text-center py-6">
                    <p className="text-sm text-gris-texte mb-3">
                        Aucune demande envoyee
                    </p>
                    <Link
                        to="/salles"
                        className="text-sm text-de-primary hover:text-de-primary-hover font-medium"
                    >
                        Parcourir les salles &rarr;
                    </Link>
                </div>
            ) : (
                <ul className="space-y-3">
                    {devis.slice(0, 3).map(d => (
                        <li
                            key={d.id}
                            className="flex items-center justify-between p-3 hover:bg-de-bg-muted rounded-lg transition-colors"
                        >
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-charbon truncate">
                                    {d.prestataire?.nom_etablissement || `Devis #${d.id}`}
                                </p>
                                <p className="text-xs text-gris-texte">
                                    {d.nb_invites} invites
                                    {d.montant_propose && ` - ${parseInt(d.montant_propose).toLocaleString()} MAD`}
                                </p>
                            </div>
                            <div className="ml-3">
                                {renduStatut(d.statut)}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default WidgetDevis;