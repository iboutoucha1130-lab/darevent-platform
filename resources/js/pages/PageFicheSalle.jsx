import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import GaleriePhotos from '../components/salles/GaleriePhotos';
import ListeAvis from '../components/salles/ListeAvis';

function PageFicheSalle() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { estConnecte, estCouple } = useAuth();

    const [salle, setSalle] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    // ============================================
    // ETATS DU FORMULAIRE DE DEVIS
    // ============================================
    const [formulaireOuvert, setFormulaireOuvert] = useState(false);
    const [dateMariage, setDateMariage] = useState('');
    const [nbInvites, setNbInvites] = useState('');
    const [message, setMessage] = useState('');
    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [erreurDevis, setErreurDevis] = useState(null);
    const [devisEnvoye, setDevisEnvoye] = useState(false);

    // ============================================
    // ETATS FAVORIS
    // ============================================
    const [estEnFavori, setEstEnFavori] = useState(false);
    const [favoriEnCours, setFavoriEnCours] = useState(false);

    // ============================================
    // CHARGEMENT DE LA SALLE
    // ============================================
    useEffect(() => {
        setChargement(true);

        axios.get(`/api/salles/${id}`)
            .then(response => {
                setSalle(response.data.salle);
                setChargement(false);
            })
            .catch(err => {
                if (err.response?.status === 404) {
                    setErreur('Cette salle est introuvable.');
                } else {
                    setErreur('Erreur de chargement. Reessayez plus tard.');
                }

                setChargement(false);
            });
    }, [id]);

    // ============================================
    // CHARGEMENT DE L'ETAT INITIAL DES FAVORIS
    // Verifie si le prestataire actuel est deja dans les favoris du couple
    // ============================================
    useEffect(() => {
        if (!salle?.prestataire?.id || !estConnecte || !estCouple) return;

        api.get('/favoris')
            .then(response => {
                const raw = response.data.favoris ?? response.data.data ?? response.data ?? [];
                const liste = Array.isArray(raw) ? raw : (raw?.data ?? []);
                const trouve = liste.some(f =>
                    (f.prestataire_id ?? f.prestataire?.id) === salle.prestataire.id
                );
                setEstEnFavori(trouve);
            })
            .catch(err => {
                console.error('Erreur chargement etat favori :', err);
            });
    }, [salle, estConnecte, estCouple]);

    // ============================================
    // FAVORIS
    // ============================================
    const basculerFavori = () => {
        if (!estConnecte) {
            navigate('/connexion');
            return;
        }

        setFavoriEnCours(true);

        const prestataireId = salle?.prestataire?.id;

        const action = estEnFavori
            ? api.delete(`/favoris/${prestataireId}`)
            : api.post('/favoris', { prestataire_id: prestataireId });

        action
            .then(() => setEstEnFavori(!estEnFavori))
            .catch(console.error)
            .finally(() => setFavoriEnCours(false));
    };

    // ============================================
    // CLIC SUR "DEMANDER UN DEVIS"
    // ============================================
    const ouvrirFormulaireDevis = () => {
        if (!estConnecte) {
            navigate('/connexion');
            return;
        }

        setErreurDevis(null);
        setFormulaireOuvert(true);
    };

    // ============================================
    // SOUMISSION DU FORMULAIRE
    // ============================================
    const envoyerDevis = (e) => {
        e.preventDefault();

        setErreurDevis(null);

        if (!dateMariage || !nbInvites) {
            setErreurDevis('Merci de renseigner la date de l\'événement et le nombre d\'invités.');
            return;
        }

        setEnvoiEnCours(true);

        api.post('/devis', {
            prestataire_id: salle.prestataire?.id,
            date_evenement: dateMariage,
            nb_invites: parseInt(nbInvites),
            message: message || null,
        })
            .then(() => {
                setDevisEnvoye(true);
                setFormulaireOuvert(false);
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

                const messageErreur = err.response?.data?.message
                    || 'Une erreur est survenue lors de l\'envoi du devis. Reessayez.';

                setErreurDevis(messageErreur);
                setEnvoiEnCours(false);
            });
    };

    // ============================================
    // ETATS DE CHARGEMENT ET D'ERREUR
    // ============================================
    if (chargement) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                <p className="text-gris-texte">Chargement de la salle...</p>
            </div>
        );
    }

    if (erreur) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                <p className="text-rouge-occupe mb-6">{erreur}</p>

                <Link
                    to="/salles"
                    className="text-de-primary hover:text-de-primary-hover text-sm font-medium"
                >
                    &larr; Retour aux salles
                </Link>
            </div>
        );
    }

    if (!salle) return null;

    const prestataire = salle.prestataire;
    const dateMinimum = new Date().toISOString().split('T')[0];

    // ============================================
    // RENDU PRINCIPAL
    // ============================================
    return (
        <div className="max-w-6xl mx-auto px-6 py-8">

            <Link
                to="/salles"
                className="inline-block text-sm text-gris-texte hover:text-charbon mb-6 transition-colors"
            >
                &larr; Retour aux salles
            </Link>

            <GaleriePhotos prestataireId={prestataire?.id} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* COLONNE GAUCHE */}
                <div className="lg:col-span-2">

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

                        <span>
                            {salle.quartier} - {prestataire?.ville_principale}
                        </span>

                        {prestataire?.note_moyenne && (
                            <>
                                <span>·</span>

                                <span className="font-medium text-charbon">
                                    {parseFloat(prestataire.note_moyenne).toFixed(1)} / 5
                                </span>
                            </>
                        )}

                        {prestataire?.annee_creation && (
                            <>
                                <span>·</span>

                                <span>
                                    Depuis {prestataire.annee_creation}
                                </span>
                            </>
                        )}

                    </div>

                    <section className="mb-10">

                        <h2 className="font-titre text-xl text-charbon mb-3">
                            A propos
                        </h2>

                        <p className="text-gris-texte leading-relaxed">
                            {prestataire?.description || 'Pas de description disponible.'}
                        </p>

                    </section>

                    <section className="mb-10">

                        <h2 className="font-titre text-xl text-charbon mb-4">
                            Caracteristiques
                        </h2>

                        <div className="grid grid-cols-2 gap-4">

                            <div className="bg-white border border-gris-bordure rounded-lg p-4">
                                <p className="text-xs text-gris-texte uppercase tracking-wide mb-1">
                                    Capacite
                                </p>

                                <p className="font-medium text-charbon">
                                    {salle.capacite_min} - {salle.capacite_max} invites
                                </p>
                            </div>

                            <div className="bg-white border border-gris-bordure rounded-lg p-4">
                                <p className="text-xs text-gris-texte uppercase tracking-wide mb-1">
                                    Parking
                                </p>

                                <p className="font-medium text-charbon">
                                    {salle.nb_parking > 0
                                        ? `${salle.nb_parking} places`
                                        : 'Non disponible'}
                                </p>
                            </div>

                            <div className="bg-white border border-gris-bordure rounded-lg p-4">
                                <p className="text-xs text-gris-texte uppercase tracking-wide mb-1">
                                    Traiteur
                                </p>

                                <p className="font-medium text-charbon">
                                    {salle.traiteur_libre
                                        ? 'Libre choix'
                                        : 'Impose par la salle'}
                                </p>
                            </div>

                            <div className="bg-white border border-gris-bordure rounded-lg p-4">
                                <p className="text-xs text-gris-texte uppercase tracking-wide mb-1">
                                    Adresse
                                </p>

                                <p className="font-medium text-charbon text-sm">
                                    {prestataire?.adresse || 'Non communiquee'}
                                </p>
                            </div>

                        </div>

                    </section>

                    {salle.services_inclus && salle.services_inclus.length > 0 && (
                        <section className="mb-10">

                            <h2 className="font-titre text-xl text-charbon mb-4">
                                Services inclus
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                                {salle.services_inclus.map((service, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <span className="text-de-primary">
                                            &#10003;
                                        </span>

                                        <span className="text-gris-texte capitalize">
                                            {service.replace(/_/g, ' ')}
                                        </span>
                                    </div>
                                ))}

                            </div>

                        </section>
                    )}

                </div>

                {/* COLONNE DROITE */}
                <div className="lg:col-span-1">

                    <div className="bg-white border border-gris-bordure rounded-xl p-6 sticky top-24">

                        <h3 className="font-titre text-lg text-charbon mb-5">
                            Tarifs
                        </h3>

                        <div className="space-y-3 mb-6">

                            {salle.prix_journee && (
                                <div className="flex items-center justify-between pb-3 border-b border-gris-bordure">

                                    <span className="text-sm text-gris-texte">
                                        Journee
                                    </span>

                                    <span className="font-medium text-charbon">
                                        {parseInt(salle.prix_journee).toLocaleString()} MAD
                                    </span>

                                </div>
                            )}

                            {salle.prix_soiree && (
                                <div className="flex items-center justify-between pb-3 border-b border-gris-bordure">

                                    <span className="text-sm text-gris-texte">
                                        Soiree
                                    </span>

                                    <span className="font-medium text-de-primary text-lg">
                                        {parseInt(salle.prix_soiree).toLocaleString()} MAD
                                    </span>

                                </div>
                            )}

                            {salle.prix_weekend && (
                                <div className="flex items-center justify-between pb-3 border-b border-gris-bordure">

                                    <span className="text-sm text-gris-texte">
                                        Week-end
                                    </span>

                                    <span className="font-medium text-charbon">
                                        {parseInt(salle.prix_weekend).toLocaleString()} MAD
                                    </span>

                                </div>
                            )}

                        </div>

                        {devisEnvoye && (
                            <div className="mb-4 p-4 rounded-lg bg-[#F0FDF4] border border-vert-succes">

                                <p className="text-sm text-de-primary font-medium mb-2">
                                    Votre demande a ete envoyee
                                </p>

                                <p className="text-xs text-gris-texte mb-3">
                                    Le prestataire vous repondra sous 48h en moyenne.
                                </p>

                                <Link
                                    to="/devis"
                                    className="text-xs text-de-primary hover:text-de-primary-hover font-medium"
                                >
                                    Voir mes demandes &rarr;
                                </Link>

                            </div>
                        )}

                        {!formulaireOuvert && !devisEnvoye && (
                            <>

                                <button
                                    onClick={ouvrirFormulaireDevis}
                                    className="w-full bg-de-primary text-white py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors mb-3"
                                >
                                    Demander un devis
                                </button>

                                <p className="text-xs text-gris-texte text-center">
                                    Reponse sous 48h en moyenne
                                </p>

                            </>
                        )}

                        {formulaireOuvert && !devisEnvoye && (
                            <form
                                onSubmit={envoyerDevis}
                                className="space-y-4"
                            >

                                {estConnecte && !estCouple && (
                                    <div className="p-3 rounded-lg bg-de-bg-muted text-xs text-gris-texte">
                                        Seul un compte organisateur peut envoyer une demande de devis.
                                    </div>
                                )}

                                <div>

                                    <label
                                        htmlFor="date_mariage"
                                        className="block text-xs text-charbon font-medium mb-1 uppercase tracking-wide"
                                    >
                                        Date de l'événement *
                                    </label>

                                    <input
                                        id="date_mariage"
                                        type="date"
                                        required
                                        min={dateMinimum}
                                        value={dateMariage}
                                        onChange={(e) => setDateMariage(e.target.value)}
                                        className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent"
                                    />

                                </div>

                                <div>

                                    <label
                                        htmlFor="nb_invites"
                                        className="block text-xs text-charbon font-medium mb-1 uppercase tracking-wide"
                                    >
                                        Nombre d'invites *
                                    </label>

                                    <input
                                        id="nb_invites"
                                        type="number"
                                        required
                                        min={salle.capacite_min || 1}
                                        max={salle.capacite_max || 9999}
                                        placeholder={`Entre ${salle.capacite_min} et ${salle.capacite_max}`}
                                        value={nbInvites}
                                        onChange={(e) => setNbInvites(e.target.value)}
                                        className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent"
                                    />

                                </div>

                                <div>

                                    <label
                                        htmlFor="message"
                                        className="block text-xs text-charbon font-medium mb-1 uppercase tracking-wide"
                                    >
                                        Message (optionnel)
                                    </label>

                                    <textarea
                                        id="message"
                                        rows={4}
                                        placeholder="Precisions sur votre projet, services souhaites..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary focus:border-transparent resize-none"
                                    />

                                </div>

                                {erreurDevis && (
                                    <div className="p-3 rounded-lg bg-red-50 border border-rouge-occupe">

                                        <p className="text-xs text-rouge-occupe">
                                            {erreurDevis}
                                        </p>

                                    </div>
                                )}

                                <div className="flex flex-col gap-2">

                                    <button
                                        type="submit"
                                        disabled={envoiEnCours}
                                        className="w-full bg-de-primary text-white py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {envoiEnCours
                                            ? 'Envoi en cours...'
                                            : 'Envoyer la demande'}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFormulaireOuvert(false);
                                            setErreurDevis(null);
                                        }}
                                        disabled={envoiEnCours}
                                        className="w-full text-sm text-gris-texte hover:text-charbon py-2 transition-colors"
                                    >
                                        Annuler
                                    </button>

                                </div>

                            </form>
                        )}

                    </div>

                </div>

            </div>

            <section className="mt-16">
                <ListeAvis prestataireId={prestataire?.id} />
            </section>

        </div>
    );
}

export default PageFicheSalle;