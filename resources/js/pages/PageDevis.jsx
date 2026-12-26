import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

// ============================================
// PAGE DEVIS COUPLE
// Affiche la liste complete des demandes de devis du couple connecte
// avec actions accepter / refuser sur les devis ayant recu une reponse
// Branche sur GET /api/devis/mes-demandes
//                PUT /api/devis/{id}/accepter
//                PUT /api/devis/{id}/refuser
// ============================================

function PageDevis() {
    const [devis, setDevis] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);
    const [actionEnCours, setActionEnCours] = useState(null); // id du devis en cours d'action
    const [filtreActif, setFiltreActif] = useState('tous'); // tous | envoye | repondu | accepte | refuse

    // ============================================
    // CHARGEMENT INITIAL
    // ============================================
    const chargerDevis = () => {
        setChargement(true);
        api.get('/devis/mes-demandes')
            .then(response => {
                const liste = response.data.devis || response.data.data || response.data || [];
                setDevis(Array.isArray(liste) ? liste : []);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement devis :', err);
                setErreur('Impossible de charger vos demandes de devis.');
                setChargement(false);
            });
    };

    useEffect(() => {
        chargerDevis();
    }, []);

    // ============================================
    // ACCEPTER UN DEVIS
    // ============================================
    const accepterDevis = (id) => {
        if (!window.confirm('Confirmez-vous l\'acceptation de ce devis ? Cette action est definitive.')) {
            return;
        }
        setActionEnCours(id);
        api.put(`/devis/${id}/accepter`)
            .then(() => {
                // Mise a jour locale du statut
                setDevis(prev => prev.map(d =>
                    d.id === id ? { ...d, statut: 'accepte' } : d
                ));
                setActionEnCours(null);
            })
            .catch(err => {
                console.error('Erreur acceptation devis :', err);
                alert('Une erreur est survenue lors de l\'acceptation du devis.');
                setActionEnCours(null);
            });
    };

    // ============================================
    // REFUSER UN DEVIS
    // ============================================
    const refuserDevis = (id) => {
        if (!window.confirm('Confirmez-vous le refus de ce devis ?')) {
            return;
        }
        setActionEnCours(id);
        api.put(`/devis/${id}/refuser`)
            .then(() => {
                setDevis(prev => prev.map(d =>
                    d.id === id ? { ...d, statut: 'refuse' } : d
                ));
                setActionEnCours(null);
            })
            .catch(err => {
                console.error('Erreur refus devis :', err);
                alert('Une erreur est survenue lors du refus du devis.');
                setActionEnCours(null);
            });
    };

    // ============================================
    // RENDU DU BADGE DE STATUT
    // ============================================
    const renduStatut = (statut) => {
        const styles = {
            envoye: 'bg-[#FFFBEB] text-[#B45309]',
            en_attente: 'bg-[#FFFBEB] text-[#B45309]',
            repondu: 'bg-blue-100 text-blue-700',
            accepte: 'bg-[#F0FDF4] text-vert-succes',
            refuse: 'bg-gray-200 text-gris-texte',
        };
        const libelles = {
            envoye: 'En attente',
            en_attente: 'En attente',
            repondu: 'Reponse recue',
            accepte: 'Accepte',
            refuse: 'Refuse',
        };
        return (
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${styles[statut] || 'bg-gray-100 text-gris-texte'}`}>
                {libelles[statut] || statut}
            </span>
        );
    };

    // ============================================
    // FORMATAGE DATE
    // ============================================
    const formaterDate = (date) => {
        if (!date) return '-';
        try {
            return new Date(date).toLocaleDateString('fr-FR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
            });
        } catch {
            return date;
        }
    };

    // ============================================
    // FILTRAGE
    // ============================================
    const devisFiltres = filtreActif === 'tous'
        ? devis
        : devis.filter(d => {
            if (filtreActif === 'envoye') {
                return d.statut === 'envoye' || d.statut === 'en_attente';
            }
            return d.statut === filtreActif;
        });

    // Compteurs par statut pour les onglets
    const compteurs = {
        tous: devis.length,
        envoye: devis.filter(d => d.statut === 'envoye' || d.statut === 'en_attente').length,
        repondu: devis.filter(d => d.statut === 'repondu').length,
        accepte: devis.filter(d => d.statut === 'accepte').length,
        refuse: devis.filter(d => d.statut === 'refuse').length,
    };

    const onglets = [
        { cle: 'tous', label: 'Tous' },
        { cle: 'envoye', label: 'En attente' },
        { cle: 'repondu', label: 'Reponses recues' },
        { cle: 'accepte', label: 'Acceptes' },
        { cle: 'refuse', label: 'Refuses' },
    ];

    // ============================================
    // RENDU
    // ============================================
    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            {/* En-tete */}
            <div className="mb-8">
                <h1 className="font-titre text-4xl text-charbon mb-2">
                    Mes demandes de devis
                </h1>
                <p className="text-gris-texte">
                    Suivez l'avancement de toutes vos demandes envoyees aux prestataires.
                </p>
            </div>

            {/* Onglets de filtrage */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gris-bordure">
                {onglets.map(onglet => (
                    <button
                        key={onglet.cle}
                        onClick={() => setFiltreActif(onglet.cle)}
                        className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                            filtreActif === onglet.cle
                                ? 'border-de-primary text-de-primary'
                                : 'border-transparent text-gris-texte hover:text-charbon'
                        }`}
                    >
                        {onglet.label}
                        <span className="ml-2 text-xs bg-de-bg-muted text-gris-texte px-2 py-0.5 rounded-full">
                            {compteurs[onglet.cle] || 0}
                        </span>
                    </button>
                ))}
            </div>

            {/* Etats */}
            {chargement ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                    <p className="text-gris-texte">Chargement de vos demandes...</p>
                </div>
            ) : erreur ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                    <p className="text-rouge-occupe mb-4">{erreur}</p>
                    <button
                        onClick={chargerDevis}
                        className="text-sm text-de-primary hover:text-de-primary-hover font-medium"
                    >
                        Reessayer
                    </button>
                </div>
            ) : devisFiltres.length === 0 ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                    <h3 className="font-titre text-xl text-charbon mb-2">
                        {filtreActif === 'tous'
                            ? 'Aucune demande de devis'
                            : 'Aucun devis dans cette categorie'}
                    </h3>
                    <p className="text-sm text-gris-texte mb-6">
                        {filtreActif === 'tous'
                            ? 'Commencez par explorer les salles et traiteurs pour envoyer vos premieres demandes.'
                            : 'Aucun devis ne correspond a ce filtre pour l\'instant.'}
                    </p>
                    {filtreActif === 'tous' && (
                        <div className="flex items-center justify-center gap-3">
                            <Link
                                to="/salles"
                                className="bg-de-primary text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors"
                            >
                                Parcourir les salles
                            </Link>
                            <Link
                                to="/traiteurs"
                                className="border border-gris-bordure text-charbon px-5 py-2 rounded-lg text-sm font-medium hover:bg-de-bg-muted transition-colors"
                            >
                                Parcourir les traiteurs
                            </Link>
                        </div>
                    )}
                </div>
            ) : (
                // ============================================
                // LISTE DES DEVIS
                // ============================================
                <div className="space-y-4">
                    {devisFiltres.map(d => (
                        <div
                            key={d.id}
                            className="bg-white border border-gris-bordure rounded-xl p-6 hover:border-de-primary transition-colors"
                        >
                            {/* Ligne haute : nom prestataire + statut */}
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-titre text-lg text-charbon mb-1">
                                        {d.prestataire?.nom_etablissement || `Devis #${d.id}`}
                                    </h3>
                                    {d.prestataire?.ville && (
                                        <p className="text-xs text-gris-texte">
                                            {d.prestataire.ville}
                                            {d.prestataire?.type && ` - ${d.prestataire.type}`}
                                        </p>
                                    )}
                                </div>
                                <div>{renduStatut(d.statut)}</div>
                            </div>

                            {/* Infos demande */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-gris-bordure">
                                <div>
                                    <p className="text-xs text-gris-texte mb-1">Date de l'événement</p>
                                    <p className="text-sm text-charbon font-medium">
                                        {formaterDate(d.date_mariage)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-gris-texte mb-1">Invites</p>
                                    <p className="text-sm text-charbon font-medium">
                                        {d.nb_invites || '-'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-gris-texte mb-1">Budget indicatif</p>
                                    <p className="text-sm text-charbon font-medium">
                                        {d.budget_indicatif
                                            ? `${parseInt(d.budget_indicatif).toLocaleString()} MAD`
                                            : '-'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-gris-texte mb-1">Envoye le</p>
                                    <p className="text-sm text-charbon font-medium">
                                        {formaterDate(d.created_at)}
                                    </p>
                                </div>
                            </div>

                            {/* Message du couple */}
                            {d.message && (
                                <div className="mb-4">
                                    <p className="text-xs text-gris-texte mb-1">Votre message</p>
                                    <p className="text-sm text-charbon bg-de-bg-muted p-3 rounded-lg">
                                        {d.message}
                                    </p>
                                </div>
                            )}

                            {/* Reponse du prestataire (si presente) */}
                            {(d.statut === 'repondu' || d.statut === 'accepte' || d.statut === 'refuse') &&
                             (d.reponse_prestataire || d.montant_propose) && (
                                <div className="mb-4 p-4 bg-de-bg-muted rounded-lg border-l-4 border-de-primary">
                                    <p className="text-xs text-de-primary font-medium mb-2 uppercase tracking-wide">
                                        Reponse du prestataire
                                    </p>
                                    {d.montant_propose && (
                                        <p className="text-2xl font-titre text-charbon mb-2">
                                            {parseInt(d.montant_propose).toLocaleString()} MAD
                                        </p>
                                    )}
                                    {d.reponse_prestataire && (
                                        <p className="text-sm text-charbon whitespace-pre-line">
                                            {d.reponse_prestataire}
                                        </p>
                                    )}
                                    {d.date_reponse && (
                                        <p className="text-xs text-gris-texte mt-2">
                                            Repondu le {formaterDate(d.date_reponse)}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    {d.prestataire?.id && (() => {
                                        const lien = d.prestataire?.type === 'traiteur'
                                            ? `/traiteurs/${d.prestataire.id}`
                                            : `/salles/${d.prestataire.id}`;
                                        return (
                                            <Link
                                                to={lien}
                                                className="text-sm text-de-primary hover:text-de-primary-hover font-medium"
                                            >
                                                Voir la fiche du prestataire &rarr;
                                            </Link>
                                        );
                                    })()}
                                </div>

                                {/* Boutons accepter/refuser uniquement si "repondu" */}
                                {d.statut === 'repondu' && (
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => refuserDevis(d.id)}
                                            disabled={actionEnCours === d.id}
                                            className="border border-gris-bordure text-charbon px-4 py-2 rounded-lg text-sm font-medium hover:bg-de-bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Refuser
                                        </button>
                                        <button
                                            onClick={() => accepterDevis(d.id)}
                                            disabled={actionEnCours === d.id}
                                            className="bg-de-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {actionEnCours === d.id ? 'En cours...' : 'Accepter'}
                                        </button>
                                    </div>
                                )}

                                {d.statut === 'accepte' && (
                                    <p className="text-sm text-de-primary font-medium">
                                        Devis accepte
                                    </p>
                                )}
                                {d.statut === 'refuse' && (
                                    <p className="text-sm text-gris-texte font-medium">
                                        Devis refuse
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default PageDevis;