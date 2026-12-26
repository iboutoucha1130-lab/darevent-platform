import React, { useState, useEffect } from 'react';
import axios from 'axios';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

// ============================================
// LISTE AVIS + FORMULAIRE
// Props : prestataireId
// Branchee sur GET /api/prestataires/{id}/avis
//          POST /api/avis
// ============================================

function ListeAvis({ prestataireId }) {
    const { user } = useAuth();
    const estCouple = user?.role === 'couple';

    const [avis, setAvis] = useState([]);
    const [statistiques, setStatistiques] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    // ============================================
    // ETATS DU FORMULAIRE
    // ============================================
    const [formulaireOuvert, setFormulaireOuvert] = useState(false);
    const [noteGlobale, setNoteGlobale] = useState(5);
    const [noteQualite, setNoteQualite] = useState(5);
    const [notePonctualite, setNotePonctualite] = useState(5);
    const [noteService, setNoteService] = useState(5);
    const [noteQualitePrix, setNoteQualitePrix] = useState(5);
    const [commentaire, setCommentaire] = useState('');
    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [erreurFormulaire, setErreurFormulaire] = useState(null);
    const [avisEnvoye, setAvisEnvoye] = useState(false);

    // ============================================
    // CHARGEMENT
    // ============================================
    const chargerAvis = () => {
        if (!prestataireId) return;

        setChargement(true);
        axios.get(`/api/prestataires/${prestataireId}/avis`)
            .then(response => {
                const raw = response.data.avis ?? response.data.data ?? response.data ?? [];
                const liste = raw?.data ?? (Array.isArray(raw) ? raw : []);
                setAvis(liste);
                setStatistiques(response.data.statistiques ?? null);
                setChargement(false);
            })
            .catch(() => {
                setErreur('Impossible de charger les avis.');
                setChargement(false);
            });
    };

    useEffect(() => {
        chargerAvis();
    }, [prestataireId]);

    // ============================================
    // SOUMISSION DE L'AVIS
    // ============================================
    const envoyerAvis = (e) => {
        e.preventDefault();
        setErreurFormulaire(null);

        if (!commentaire.trim()) {
            setErreurFormulaire('Merci d\'ecrire un commentaire.');
            return;
        }

        setEnvoiEnCours(true);

        api.post('/avis', {
            prestataire_id: prestataireId,
            note_globale: noteGlobale,
            note_qualite: noteQualite,
            note_ponctualite: notePonctualite,
            note_service: noteService,
            note_qualite_prix: noteQualitePrix,
            commentaire: commentaire.trim(),
        })
            .then(() => {
                setAvisEnvoye(true);
                setFormulaireOuvert(false);
                setEnvoiEnCours(false);
                setCommentaire('');
                // Recharger les avis
                chargerAvis();
            })
            .catch(err => {
                const msg = err.response?.data?.message
                    || 'Une erreur est survenue. Reessayez.';
                setErreurFormulaire(msg);
                setEnvoiEnCours(false);
            });
    };

    // ============================================
    // COMPOSANT ETOILES CLIQUABLES
    // ============================================
    const EtoilesSelecteur = ({ valeur, onChange }) => (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(i => (
                <button
                    key={i}
                    type="button"
                    onClick={() => onChange(i)}
                    className={`text-xl transition-colors ${
                        i <= valeur ? 'text-de-primary-hover' : 'text-gris-bordure hover:text-de-primary-hover'
                    }`}
                >
                    ★
                </button>
            ))}
        </div>
    );

    // ============================================
    // COMPOSANT ETOILES AFFICHAGE SEUL
    // ============================================
    const Etoiles = ({ note }) => (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
                <span
                    key={i}
                    className={`text-base ${i <= note ? 'text-de-primary-hover' : 'text-gris-bordure'}`}
                >
                    ★
                </span>
            ))}
        </div>
    );

    // ============================================
    // ETATS DE CHARGEMENT / ERREUR
    // ============================================
    if (chargement) {
        return (
            <section className="mb-10">
                <h2 className="font-titre text-xl text-charbon mb-4">Avis clients</h2>
                <p className="text-sm text-gris-texte">Chargement des avis...</p>
            </section>
        );
    }

    if (erreur) {
        return (
            <section className="mb-10">
                <h2 className="font-titre text-xl text-charbon mb-4">Avis clients</h2>
                <p className="text-sm text-rouge-occupe">{erreur}</p>
            </section>
        );
    }

    return (
        <section className="mb-10">

            {/* En-tete avec moyenne + bouton laisser un avis */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                    <h2 className="font-titre text-xl text-charbon">Avis clients</h2>

                    {statistiques && statistiques.total > 0 && (
                        <div className="flex items-center gap-2">
                            <span className="font-titre text-2xl text-charbon">
                                {statistiques.note_moyenne}
                            </span>
                            <div className="flex flex-col">
                                <Etoiles note={Math.round(statistiques.note_moyenne)} />
                                <span className="text-xs text-gris-texte">
                                    {statistiques.total} avis
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Bouton laisser un avis — visible uniquement aux couples */}
                {estCouple && !avisEnvoye && !formulaireOuvert && (
                    <button
                        onClick={() => setFormulaireOuvert(true)}
                        className="bg-de-primary text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors"
                    >
                        Laisser un avis
                    </button>
                )}

                {avisEnvoye && (
                    <span className="text-sm text-de-primary font-medium">
                        ✓ Votre avis a ete publie
                    </span>
                )}
            </div>

            {/* ============================================
                FORMULAIRE D'AVIS
                ============================================ */}
            {formulaireOuvert && estCouple && (
                <form
                    onSubmit={envoyerAvis}
                    className="bg-white border border-gris-bordure rounded-xl p-6 mb-6"
                >
                    <h3 className="font-titre text-lg text-charbon mb-5">
                        Votre avis
                    </h3>

                    {/* Notes detaillees */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">

                        <div>
                            <label className="block text-xs text-charbon font-medium mb-2 uppercase tracking-wide">
                                Note globale *
                            </label>
                            <EtoilesSelecteur valeur={noteGlobale} onChange={setNoteGlobale} />
                        </div>

                        <div>
                            <label className="block text-xs text-charbon font-medium mb-2 uppercase tracking-wide">
                                Qualite
                            </label>
                            <EtoilesSelecteur valeur={noteQualite} onChange={setNoteQualite} />
                        </div>

                        <div>
                            <label className="block text-xs text-charbon font-medium mb-2 uppercase tracking-wide">
                                Ponctualite
                            </label>
                            <EtoilesSelecteur valeur={notePonctualite} onChange={setNotePonctualite} />
                        </div>

                        <div>
                            <label className="block text-xs text-charbon font-medium mb-2 uppercase tracking-wide">
                                Service
                            </label>
                            <EtoilesSelecteur valeur={noteService} onChange={setNoteService} />
                        </div>

                        <div>
                            <label className="block text-xs text-charbon font-medium mb-2 uppercase tracking-wide">
                                Qualite / Prix
                            </label>
                            <EtoilesSelecteur valeur={noteQualitePrix} onChange={setNoteQualitePrix} />
                        </div>

                    </div>

                    {/* Commentaire */}
                    <div className="mb-4">
                        <label className="block text-xs text-charbon font-medium mb-2 uppercase tracking-wide">
                            Commentaire *
                        </label>
                        <textarea
                            rows={4}
                            placeholder="Partagez votre experience avec cet etablissement..."
                            value={commentaire}
                            onChange={(e) => setCommentaire(e.target.value)}
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent resize-none"
                        />
                    </div>

                    {/* Erreur */}
                    {erreurFormulaire && (
                        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-rouge-occupe">
                            <p className="text-xs text-rouge-occupe">{erreurFormulaire}</p>
                        </div>
                    )}

                    {/* Boutons */}
                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={envoiEnCours}
                            className="bg-de-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {envoiEnCours ? 'Publication...' : 'Publier mon avis'}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setFormulaireOuvert(false);
                                setErreurFormulaire(null);
                            }}
                            disabled={envoiEnCours}
                            className="text-sm text-gris-texte hover:text-charbon py-2 px-4 transition-colors"
                        >
                            Annuler
                        </button>
                    </div>
                </form>
            )}

            {/* ============================================
                LISTE DES AVIS
                ============================================ */}
            {avis.length === 0 ? (
                <div className="bg-white border border-gris-bordure rounded-xl p-8 text-center">
                    <p className="text-gris-texte text-sm">Aucun avis pour le moment.</p>
                    {estCouple && !avisEnvoye && (
                        <p className="text-gris-texte text-xs mt-1">
                            Soyez le premier a laisser un avis.
                        </p>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {avis.map(avisItem => (
                        <div
                            key={avisItem.id}
                            className="bg-white border border-gris-bordure rounded-xl p-5"
                        >
                            {/* Auteur + date + note */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-de-primary text-white flex items-center justify-center text-sm font-medium flex-shrink-0">
                                        {avisItem.couple?.name
                                            ? avisItem.couple.name.charAt(0).toUpperCase()
                                            : '?'}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-charbon">
                                            {avisItem.couple?.prenom
                                                ? `${avisItem.couple.prenom} ${avisItem.couple.name}`
                                                : avisItem.couple?.name ?? 'Anonyme'}
                                            {avisItem.verifie && (
                                                <span className="ml-2 text-xs bg-de-primary text-white px-2 py-0.5 rounded-full">
                                                    Verifie
                                                </span>
                                            )}
                                        </p>
                                        <p className="text-xs text-gris-texte">
                                            {new Date(avisItem.created_at).toLocaleDateString('fr-MA', {
                                                year: 'numeric',
                                                month: 'long',
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <Etoiles note={avisItem.note_globale} />
                            </div>

                            {/* Notes détaillées */}
                            {(avisItem.note_qualite || avisItem.note_ponctualite || avisItem.note_service) && (
                                <div className="flex flex-wrap gap-3 mb-3">
                                    {avisItem.note_qualite && (
                                        <span className="text-xs text-gris-texte bg-de-bg-muted px-2 py-1 rounded">
                                            Qualite : {avisItem.note_qualite}/5
                                        </span>
                                    )}
                                    {avisItem.note_ponctualite && (
                                        <span className="text-xs text-gris-texte bg-de-bg-muted px-2 py-1 rounded">
                                            Ponctualite : {avisItem.note_ponctualite}/5
                                        </span>
                                    )}
                                    {avisItem.note_service && (
                                        <span className="text-xs text-gris-texte bg-de-bg-muted px-2 py-1 rounded">
                                            Service : {avisItem.note_service}/5
                                        </span>
                                    )}
                                    {avisItem.note_qualite_prix && (
                                        <span className="text-xs text-gris-texte bg-de-bg-muted px-2 py-1 rounded">
                                            Qualite/Prix : {avisItem.note_qualite_prix}/5
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Commentaire */}
                            {avisItem.commentaire && (
                                <p className="text-sm text-gris-texte leading-relaxed">
                                    {avisItem.commentaire}
                                </p>
                            )}

                            {/* Reponse prestataire */}
                            {avisItem.reponse_prestataire && (
                                <div className="mt-4 p-4 bg-de-bg-muted rounded-lg border-l-4 border-de-primary">
                                    <p className="text-xs text-de-primary font-medium mb-1 uppercase tracking-wide">
                                        Reponse de l'etablissement
                                    </p>
                                    <p className="text-sm text-charbon">
                                        {avisItem.reponse_prestataire}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ListeAvis;