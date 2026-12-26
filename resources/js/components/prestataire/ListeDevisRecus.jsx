import React, { useState, useEffect } from 'react';
import api from '../../services/api';

// ============================================
// LISTE DES DEVIS RECUS (cote prestataire)
// Branche sur GET /api/devis/recus
// Permet de cliquer sur "Repondre" pour ouvrir un mini-formulaire
// qui appelle PUT /api/devis/{id}/repondre
// ============================================

function ListeDevisRecus({ onUpdate }) {
    const [devis, setDevis] = useState([]);
    const [chargement, setChargement] = useState(true);

    // Etat du formulaire de reponse (devis_id en cours d'edition)
    const [devisEnReponse, setDevisEnReponse] = useState(null);
    const [reponse, setReponse] = useState({ montant_propose: '', reponse_prestataire: '' });
    const [envoiEnCours, setEnvoiEnCours] = useState(false);

    const chargerDevis = () => {
        setChargement(true);
        api.get('/devis/recus')
            .then(response => {
                const liste = response.data.devis || response.data.data || response.data || [];
                setDevis(Array.isArray(liste) ? liste : []);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement devis recus :', err);
                setChargement(false);
            });
    };

    useEffect(() => {
        chargerDevis();
    }, []);

    const ouvrirReponse = (d) => {
        setDevisEnReponse(d.id);
        setReponse({ montant_propose: '', reponse_prestataire: '' });
    };

    const annulerReponse = () => {
        setDevisEnReponse(null);
        setReponse({ montant_propose: '', reponse_prestataire: '' });
    };

    const envoyerReponse = async (devisId) => {
        if (!reponse.montant_propose || !reponse.reponse_prestataire) {
            alert('Veuillez remplir le montant et le message.');
            return;
        }

        setEnvoiEnCours(true);
        try {
            await api.put(`/devis/${devisId}/repondre`, {
                montant_propose: parseFloat(reponse.montant_propose),
                reponse_prestataire: reponse.reponse_prestataire,
            });

            // Recharger la liste pour afficher le statut mis a jour
            chargerDevis();
            setDevisEnReponse(null);
            setReponse({ montant_propose: '', reponse_prestataire: '' });

            // Notifier le parent pour rafraichir les stats
            if (onUpdate) onUpdate();

            alert('Reponse envoyee avec succes !');
        } catch (err) {
            console.error('Erreur envoi reponse :', err);
            alert('Erreur lors de l\'envoi. Reessayez.');
        }
        setEnvoiEnCours(false);
    };

    const renduStatut = (statut) => {
        const styles = {
            en_attente: 'bg-[#FFFBEB] text-[#B45309]',
            repondu: 'bg-blue-100 text-blue-700',
            accepte: 'bg-[#F0FDF4] text-vert-succes',
            refuse: 'bg-red-100 text-rouge-occupe',
        };
        const libelles = {
            en_attente: 'En attente',
            repondu: 'Reponse envoyee',
            accepte: 'Accepté par le client',
            refuse: 'Refuse',
        };
        return (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${styles[statut] || 'bg-gray-100 text-gris-texte'}`}>
                {libelles[statut] || statut}
            </span>
        );
    };

    const formaterDate = (dateStr) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleDateString('fr-FR', {
            day: 'numeric', month: 'long', year: 'numeric',
        });
    };

    if (chargement) {
        return (
            <div className="bg-white border border-gris-bordure rounded-xl p-6">
                <p className="text-sm text-gris-texte text-center py-8">Chargement des devis...</p>
            </div>
        );
    }

    if (devis.length === 0) {
        return (
            <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                <h3 className="font-titre text-lg text-charbon mb-2">Aucun devis pour l'instant</h3>
                <p className="text-sm text-gris-texte">
                    Quand des organisateurs vous enverront des demandes, elles s'afficheront ici.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white border border-gris-bordure rounded-xl overflow-hidden">

            <div className="p-5 border-b border-gris-bordure">
                <h3 className="font-titre text-lg text-charbon">Devis recus ({devis.length})</h3>
            </div>

            <ul className="divide-y divide-gris-bordure">
                {devis.map(d => (
                    <li key={d.id} className="p-5">

                        {/* En-tete du devis */}
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <p className="font-medium text-charbon">
                                    {d.couple?.prenom} {d.couple?.name}
                                </p>
                                <p className="text-xs text-gris-texte">
                                    {d.nb_invites} invités - événement le {formaterDate(d.date_evenement)}
                                </p>
                            </div>
                            {renduStatut(d.statut)}
                        </div>

                        {/* Message du couple */}
                        {d.message && (
                            <div className="bg-de-bg-muted rounded-lg p-3 mb-3 text-sm text-gris-texte italic">
                                "{d.message}"
                            </div>
                        )}

                        {/* Reponse deja envoyee (si applicable) */}
                        {d.reponse_prestataire && (
                            <div className="bg-de-primary bg-opacity-5 border border-de-primary border-opacity-20 rounded-lg p-3 mb-3 text-sm">
                                <p className="text-xs text-gris-texte uppercase tracking-wide mb-1">Votre reponse</p>
                                <p className="text-charbon mb-2">{d.reponse_prestataire}</p>
                                {d.montant_propose && (
                                    <p className="font-medium text-de-primary">
                                        Montant propose : {parseInt(d.montant_propose).toLocaleString()} MAD
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Formulaire de reponse (si on est en mode edition) */}
                        {devisEnReponse === d.id ? (
                            <div className="bg-de-bg-muted rounded-lg p-4 space-y-3">
                                <div>
                                    <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-1">
                                        Montant propose (MAD)
                                    </label>
                                    <input
                                        type="number"
                                        value={reponse.montant_propose}
                                        onChange={(e) => setReponse({ ...reponse, montant_propose: e.target.value })}
                                        placeholder="50000"
                                        className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-1">
                                        Message au client
                                    </label>
                                    <textarea
                                        value={reponse.reponse_prestataire}
                                        onChange={(e) => setReponse({ ...reponse, reponse_prestataire: e.target.value })}
                                        rows={3}
                                        placeholder="Bonjour, nous sommes disponibles le 14 juin..."
                                        className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => envoyerReponse(d.id)}
                                        disabled={envoiEnCours}
                                        className="bg-de-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50"
                                    >
                                        {envoiEnCours ? 'Envoi...' : 'Envoyer la reponse'}
                                    </button>
                                    <button
                                        onClick={annulerReponse}
                                        className="border border-gris-bordure text-gris-texte px-4 py-2 rounded-lg text-sm hover:border-charbon hover:text-charbon transition-colors"
                                    >
                                        Annuler
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // Bouton "Repondre" si en attente
                            d.statut === 'en_attente' && (
                                <button
                                    onClick={() => ouvrirReponse(d)}
                                    className="bg-de-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors"
                                >
                                    Repondre
                                </button>
                            )
                        )}

                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListeDevisRecus;