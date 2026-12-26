import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

// ============================================
// PAGE FAVORIS COUPLE (/favoris)
//
// Affiche la liste de tous les prestataires mis en favori par le couple
// avec :
// - filtre par type (Tous / Salles / Traiteurs)
// - bouton "Retirer des favoris" sur chaque carte
// - lien vers la fiche du prestataire
//
// Branche sur GET /api/favoris
//            DELETE /api/favoris/{prestataireId}
// ============================================

function PageFavoris() {
    const [favoris, setFavoris] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);
    const [suppressionEnCours, setSuppressionEnCours] = useState(null);
    const [filtreActif, setFiltreActif] = useState('tous'); // tous | salle | traiteur

    // ============================================
    // CHARGEMENT DES FAVORIS
    // ============================================
    const chargerFavoris = () => {
        setChargement(true);

        api.get('/favoris')
            .then(response => {
                const raw = response.data.favoris ?? response.data.data ?? response.data ?? [];
                const liste = Array.isArray(raw) ? raw : (raw?.data ?? []);
                setFavoris(liste);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement favoris :', err);
                setErreur('Impossible de charger vos favoris.');
                setChargement(false);
            });
    };

    useEffect(() => {
        chargerFavoris();
    }, []);

    // ============================================
    // RETIRER UN FAVORI
    // ============================================
    const retirerFavori = (prestataireId) => {
        if (!window.confirm('Retirer ce prestataire de vos favoris ?')) {
            return;
        }

        setSuppressionEnCours(prestataireId);

        api.delete(`/favoris/${prestataireId}`)
            .then(() => {
                setFavoris(prev => prev.filter(f =>
                    (f.prestataire_id ?? f.prestataire?.id) !== prestataireId
                ));
                setSuppressionEnCours(null);
            })
            .catch(err => {
                console.error('Erreur suppression favori :', err);
                alert('Une erreur est survenue lors de la suppression.');
                setSuppressionEnCours(null);
            });
    };

    // ============================================
    // DETERMINE LE TYPE D'UN FAVORI (salle / traiteur)
    // ============================================
    const getType = (favori) => {
        const p = favori.prestataire;
        if (!p) return null;
        if (p.salle || p.type === 'salle') return 'salle';
        if (p.traiteur || p.type === 'traiteur') return 'traiteur';
        return p.type ?? null;
    };

    // ============================================
    // DETERMINE LE LIEN VERS LA FICHE
    // ============================================
    const getLienFiche = (favori) => {
        const p = favori.prestataire;
        if (!p) return null;
        if (p.salle?.id) return `/salles/${p.salle.id}`;
        if (p.traiteur?.id) return `/traiteurs/${p.traiteur.id}`;
        // Fallback : type + id du prestataire
        if (p.type === 'salle') return `/salles/${p.id}`;
        if (p.type === 'traiteur') return `/traiteurs/${p.id}`;
        return null;
    };

    // ============================================
    // FILTRAGE
    // ============================================
    const favorisFiltres = filtreActif === 'tous'
        ? favoris
        : favoris.filter(f => getType(f) === filtreActif);

    const compteurs = {
        tous: favoris.length,
        salle: favoris.filter(f => getType(f) === 'salle').length,
        traiteur: favoris.filter(f => getType(f) === 'traiteur').length,
    };

    const onglets = [
        { cle: 'tous', label: 'Tous' },
        { cle: 'salle', label: 'Salles' },
        { cle: 'traiteur', label: 'Traiteurs' },
    ];

    // ============================================
    // RENDU
    // ============================================
    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            {/* En-tete */}
            <div className="mb-8">
                <h1 className="font-titre text-4xl text-charbon mb-2">
                    Mes favoris
                </h1>
                <p className="text-gris-texte">
                    Retrouvez ici tous les prestataires que vous avez sauvegardes.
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

            {/* ============================================
                ETATS
                ============================================ */}
            {chargement ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                    <p className="text-gris-texte">Chargement de vos favoris...</p>
                </div>
            ) : erreur ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                    <p className="text-rouge-occupe mb-4">{erreur}</p>
                    <button
                        onClick={chargerFavoris}
                        className="text-sm text-de-primary hover:text-de-primary-hover font-medium"
                    >
                        Reessayer
                    </button>
                </div>
            ) : favorisFiltres.length === 0 ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-12 text-center">
                    <h3 className="font-titre text-xl text-charbon mb-2">
                        {filtreActif === 'tous'
                            ? 'Aucun favori pour le moment'
                            : 'Aucun favori dans cette categorie'}
                    </h3>
                    <p className="text-sm text-gris-texte mb-6">
                        {filtreActif === 'tous'
                            ? 'Explorez les salles et traiteurs et cliquez sur le coeur pour les sauvegarder ici.'
                            : 'Aucun prestataire de ce type dans vos favoris.'}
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
                // GRILLE DES FAVORIS
                // ============================================
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorisFiltres.map(favori => {
                        const prestataire = favori.prestataire;
                        const prestataireId = favori.prestataire_id ?? prestataire?.id;
                        const type = getType(favori);
                        const lien = getLienFiche(favori);
                        const enSuppression = suppressionEnCours === prestataireId;

                        // Degrade selon le type pour le placeholder visuel
                        const gradientFond = type === 'traiteur'
                            ? 'from-de-primary to-de-primary-hover'
                            : 'from-de-dark to-de-dark-muted';

                        return (
                            <div
                                key={favori.id ?? prestataireId}
                                className="bg-white border border-gris-bordure rounded-xl overflow-hidden hover:border-de-primary transition-colors flex flex-col"
                            >
                                {/* Visuel placeholder */}
                                <Link
                                    to={lien || '#'}
                                    className={`block h-40 bg-gradient-to-br ${gradientFond} relative`}
                                >
                                    {/* Badge type */}
                                    {type && (
                                        <span className="absolute top-3 left-3 bg-white bg-opacity-90 text-charbon text-xs px-3 py-1 rounded-full font-medium capitalize">
                                            {type}
                                        </span>
                                    )}
                                </Link>

                                {/* Contenu */}
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="font-titre text-lg text-charbon mb-1 line-clamp-1">
                                        {prestataire?.nom_etablissement || 'Prestataire'}
                                    </h3>

                                    <div className="flex items-center gap-2 text-xs text-gris-texte mb-3">
                                        {prestataire?.ville_principale && (
                                            <span>{prestataire.ville_principale}</span>
                                        )}
                                        {prestataire?.note_moyenne && (
                                            <>
                                                <span>·</span>
                                                <span className="flex items-center gap-1">
                                                    <span className="text-de-primary">★</span>
                                                    <span className="text-charbon font-medium">
                                                        {parseFloat(prestataire.note_moyenne).toFixed(1)}
                                                    </span>
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {prestataire?.description && (
                                        <p className="text-xs text-gris-texte mb-4 line-clamp-2 flex-1">
                                            {prestataire.description}
                                        </p>
                                    )}

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 mt-auto">
                                        {lien && (
                                            <Link
                                                to={lien}
                                                className="flex-1 text-center bg-de-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors"
                                            >
                                                Voir la fiche
                                            </Link>
                                        )}
                                        <button
                                            onClick={() => retirerFavori(prestataireId)}
                                            disabled={enSuppression}
                                            title="Retirer des favoris"
                                            className="px-3 py-2 border border-gris-bordure rounded-lg text-de-primary hover:bg-de-bg-muted hover:border-de-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {enSuppression ? '...' : '♥'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

        </div>
    );
}

export default PageFavoris;