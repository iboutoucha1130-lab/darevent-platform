import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import GaleriePhotos from '../components/salles/GaleriePhotos';
import ListeAvis from '../components/salles/ListeAvis';

// ============================================
// PAGE FICHE TRAITEUR (/traiteurs/:id)
// Affiche : presentation + formules detaillees + formulaire devis inline
// Le devis est lie a une formule specifique (formule_id)
// ============================================

function PageFicheTraiteur() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { estConnecte, user } = useAuth();

    const [traiteur, setTraiteur] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    // ============================================
    // ETATS FAVORIS
    // ============================================
    const [estEnFavori, setEstEnFavori] = useState(false);
    const [favoriEnCours, setFavoriEnCours] = useState(false);

    // ============================================
    // ETATS DU FORMULAIRE DE DEVIS
    // formulaireOuvertPour = id de la formule selectionnee (null = ferme)
    // ============================================
    const [formulaireOuvertPour, setFormulaireOuvertPour] = useState(null);
    const [dateMariage, setDateMariage] = useState('');
    const [nbInvites, setNbInvites] = useState('');
    const [message, setMessage] = useState('');
    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [erreurDevis, setErreurDevis] = useState(null);
    const [devisEnvoyePour, setDevisEnvoyePour] = useState(null); // id formule dont le devis a ete envoye

    useEffect(() => {
        setChargement(true);

        axios.get(`/api/traiteurs/${id}`)
            .then(response => {
                setTraiteur(response.data.traiteur);
                setChargement(false);
            })
            .catch(err => {
                if (err.response?.status === 404) {
                    setErreur('Ce traiteur est introuvable.');
                } else {
                    setErreur('Erreur de chargement. Reessayez plus tard.');
                }
                setChargement(false);
            });
    }, [id]);

    // ============================================
    // FAVORIS
    // ============================================
    const basculerFavori = () => {
        if (!estConnecte) {
            navigate('/connexion');
            return;
        }

        setFavoriEnCours(true);

        const action = estEnFavori
            ? api.delete(`/favoris/${prestataire.id}`)
            : api.post('/favoris', { prestataire_id: prestataire.id });

        action
            .then(() => setEstEnFavori(!estEnFavori))
            .catch(console.error)
            .finally(() => setFavoriEnCours(false));
    };

    // ============================================
    // CLIC SUR "DEMANDER UN DEVIS POUR CETTE FORMULE"
    // ============================================
    const ouvrirFormulaireDevis = (formuleId) => {
        if (!estConnecte) {
            navigate('/connexion');
            return;
        }

        // Verifier que c'est bien un compte couple
        if (user?.role !== 'couple') {
            return;
        }

        setErreurDevis(null);
        setDateMariage('');
        setNbInvites('');
        setMessage('');
        setFormulaireOuvertPour(formuleId);
    };

    const fermerFormulaire = () => {
        setFormulaireOuvertPour(null);
        setErreurDevis(null);
    };

    // ============================================
    // SOUMISSION DU FORMULAIRE
    // POST /api/devis avec formule_id
    // ============================================
    const envoyerDevis = (e, formule) => {
        e.preventDefault();
        setErreurDevis(null);

        if (!dateMariage || !nbInvites) {
            setErreurDevis('Merci de renseigner la date de l\'événement et le nombre d\'invités.');
            return;
        }

        setEnvoiEnCours(true);

        api.post('/devis', {
            prestataire_id: traiteur.prestataire?.id,
            formule_id: formule.id,
            date_evenement: dateMariage,
            nb_invites: parseInt(nbInvites),
            message: message || null,
        })
            .then(() => {
                setDevisEnvoyePour(formule.id);
                setFormulaireOuvertPour(null);
                setEnvoiEnCours(false);
                setDateMariage('');
                setNbInvites('');
                setMessage('');
            })
            .catch(err => {
                console.error('Erreur envoi devis :', err);

                if (err.response?.status === 401) {
                    navigate('/connexion');
                    return;
                }

                const msg = err.response?.data?.message
                    || 'Une erreur est survenue lors de l\'envoi. Reessayez.';

                setErreurDevis(msg);
                setEnvoiEnCours(false);
            });
    };

    const formaterType = (type) => {
        if (!type) return '';

        return type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1);
    };

    const dateMinimum = new Date().toISOString().split('T')[0];

    if (chargement) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                <p className="text-gris-texte">Chargement du traiteur...</p>
            </div>
        );
    }

    if (erreur) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                <p className="text-rouge-occupe mb-6">{erreur}</p>

                <Link
                    to="/traiteurs"
                    className="text-de-primary hover:text-de-primary-hover text-sm font-medium"
                >
                    &larr; Retour aux traiteurs
                </Link>
            </div>
        );
    }

    if (!traiteur) return null;

    const prestataire = traiteur.prestataire;
    const estCouple = user?.role === 'couple';

    return (
        <div className="max-w-6xl mx-auto px-6 py-8">

            <Link
                to="/traiteurs"
                className="inline-block text-sm text-gris-texte hover:text-charbon mb-6 transition-colors"
            >
                &larr; Retour aux traiteurs
            </Link>

            {/* Galerie photos */}
            <GaleriePhotos prestataireId={prestataire?.id} />

            {/* En-tete */}
            <div className="flex items-start justify-between mb-2">
                <h1 className="font-titre text-4xl text-charbon">
                    {prestataire?.nom_etablissement}
                </h1>

                <div className="flex items-center gap-3">
                    {prestataire?.statut_verifie && (
                        <span className="bg-de-primary text-white text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap">
                            Verifie
                        </span>
                    )}

                    <button
                        onClick={basculerFavori}
                        disabled={favoriEnCours}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                            estEnFavori
                                ? 'bg-de-primary text-white border-de-primary'
                                : 'bg-white text-gris-texte border-gris-bordure hover:border-de-primary hover:text-de-primary'
                        }`}
                    >
                        {estEnFavori ? '♥ Favori' : '♡ Ajouter aux favoris'}
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-gris-texte mb-8">
                <span>{formaterType(traiteur.type_cuisine)}</span>

                <span>·</span>

                <span>{prestataire?.ville_principale}</span>

                {prestataire?.note_moyenne && (
                    <>
                        <span>·</span>

                        <span className="font-medium text-charbon">
                            {parseFloat(prestataire.note_moyenne).toFixed(1)} / 5
                        </span>
                    </>
                )}
            </div>

            {/* Description */}
            <section className="mb-12">
                <h2 className="font-titre text-xl text-charbon mb-3">A propos</h2>

                <p className="text-gris-texte leading-relaxed">
                    {prestataire?.description || 'Pas de description disponible.'}
                </p>
            </section>

            {/* Formules */}
            <section>
                <h2 className="font-titre text-2xl text-charbon mb-6">Nos formules</h2>

                {traiteur.formules_actives && traiteur.formules_actives.length > 0 ? (
                    <div className="space-y-6">
                        {traiteur.formules_actives.map(formule => (
                            <div
                                key={formule.id}
                                className="bg-white border border-gris-bordure rounded-xl p-6"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="font-titre text-xl text-charbon mb-1">
                                            {formule.nom}
                                        </h3>

                                        <p className="text-sm text-gris-texte">
                                            Min. {formule.min_personnes} personnes - {formule.duree_minutes} min
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-titre text-2xl text-de-primary">
                                            {parseInt(formule.prix_par_personne).toLocaleString()} MAD
                                        </p>

                                        <p className="text-xs text-gris-texte">par personne</p>
                                    </div>
                                </div>

                                {formule.description && (
                                    <p className="text-sm text-gris-texte mb-4">{formule.description}</p>
                                )}

                                {formule.contenu && formule.contenu.length > 0 && (
                                    <div className="pt-4 border-t border-gris-bordure">
                                        <p className="text-xs uppercase tracking-wide text-gris-texte mb-3">
                                            Au menu
                                        </p>

                                        <ul className="space-y-2">
                                            {formule.contenu.map((plat, idx) => (
                                                <li
                                                    key={idx}
                                                    className="flex items-start gap-2 text-sm text-gris-texte"
                                                >
                                                    <span className="text-de-primary mt-0.5">
                                                        &#10003;
                                                    </span>

                                                    <span>{plat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* ============================================
                                    MESSAGE DE SUCCES apres envoi du devis
                                    ============================================ */}
                                {devisEnvoyePour === formule.id && (
                                    <div className="mt-5 p-4 rounded-lg bg-[#F0FDF4] border border-vert-succes">
                                        <p className="text-sm text-de-primary font-medium mb-1">
                                            Votre demande a ete envoyee
                                        </p>

                                        <p className="text-xs text-gris-texte mb-2">
                                            Le traiteur vous repondra sous 48h en moyenne.
                                        </p>

                                        <Link
                                            to="/devis"
                                            className="text-xs text-de-primary hover:text-de-primary-hover font-medium"
                                        >
                                            Voir mes demandes &rarr;
                                        </Link>
                                    </div>
                                )}

                                {/* ============================================
                                    BOUTON CTA
                                    Cache si formulaire ouvert pour cette formule ou succes
                                    ============================================ */}
                                {formulaireOuvertPour !== formule.id && devisEnvoyePour !== formule.id && (
                                    <>
                                        {/* Avertissement si connecte mais pas couple */}
                                        {estConnecte && !estCouple && (
                                            <p className="mt-5 text-xs text-gris-texte text-center">
                                                Seul un compte organisateur peut envoyer une demande de devis.
                                            </p>
                                        )}

                                        {(!estConnecte || estCouple) && (
                                            <button
                                                onClick={() => ouvrirFormulaireDevis(formule.id)}
                                                className="mt-5 w-full bg-de-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors"
                                            >
                                                Demander un devis pour cette formule
                                            </button>
                                        )}
                                    </>
                                )}

                                {/* ============================================
                                    FORMULAIRE INLINE DE DEVIS
                                    S'ouvre sous le bouton de la formule cliquee
                                    ============================================ */}
                                {formulaireOuvertPour === formule.id && (
                                    <form
                                        onSubmit={(e) => envoyerDevis(e, formule)}
                                        className="mt-5 pt-5 border-t border-gris-bordure space-y-4"
                                    >
                                        <p className="text-sm font-medium text-charbon mb-3">
                                            Demande pour : <span className="text-de-primary">{formule.nom}</span>
                                        </p>

                                        {/* Date mariage */}
                                        <div>
                                            <label
                                                htmlFor={`date_mariage_${formule.id}`}
                                                className="block text-xs text-charbon font-medium mb-1 uppercase tracking-wide"
                                            >
                                                Date de l'événement *
                                            </label>

                                            <input
                                                id={`date_mariage_${formule.id}`}
                                                type="date"
                                                required
                                                min={dateMinimum}
                                                value={dateMariage}
                                                onChange={(e) => setDateMariage(e.target.value)}
                                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent"
                                            />
                                        </div>

                                        {/* Nombre d'invites */}
                                        <div>
                                            <label
                                                htmlFor={`nb_invites_${formule.id}`}
                                                className="block text-xs text-charbon font-medium mb-1 uppercase tracking-wide"
                                            >
                                                Nombre d'invites *
                                            </label>

                                            <input
                                                id={`nb_invites_${formule.id}`}
                                                type="number"
                                                required
                                                min={formule.min_personnes || 1}
                                                max={formule.max_personnes || 9999}
                                                placeholder={`Min. ${formule.min_personnes || 1} personnes`}
                                                value={nbInvites}
                                                onChange={(e) => setNbInvites(e.target.value)}
                                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent"
                                            />
                                        </div>

                                        {/* Message optionnel */}
                                        <div>
                                            <label
                                                htmlFor={`message_${formule.id}`}
                                                className="block text-xs text-charbon font-medium mb-1 uppercase tracking-wide"
                                            >
                                                Message (optionnel)
                                            </label>

                                            <textarea
                                                id={`message_${formule.id}`}
                                                rows={3}
                                                placeholder="Precisions sur votre projet, allergies, preferences..."
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent resize-none"
                                            />
                                        </div>

                                        {/* Erreur */}
                                        {erreurDevis && (
                                            <div className="p-3 rounded-lg bg-red-50 border border-rouge-occupe">
                                                <p className="text-xs text-rouge-occupe">
                                                    {erreurDevis}
                                                </p>
                                            </div>
                                        )}

                                        {/* Boutons */}
                                        <div className="flex flex-col gap-2">
                                            <button
                                                type="submit"
                                                disabled={envoiEnCours}
                                                className="w-full bg-de-primary text-white py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {envoiEnCours ? 'Envoi en cours...' : 'Envoyer la demande'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={fermerFormulaire}
                                                disabled={envoiEnCours}
                                                className="w-full text-sm text-gris-texte hover:text-charbon py-2 transition-colors"
                                            >
                                                Annuler
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gris-texte">
                        Aucune formule disponible pour ce traiteur.
                    </p>
                )}
            </section>
            {/* Avis */}
            <section className="mt-16">
                <ListeAvis prestataireId={prestataire?.id} />
            </section>
        </div>
    );
}

export default PageFicheTraiteur;