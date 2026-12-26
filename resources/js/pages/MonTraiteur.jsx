import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import UploadPhotos from '../components/prestataire/UploadPhotos';

const TYPES_CUISINE = [
    { valeur: 'marocaine_traditionnelle', label: 'Marocaine traditionnelle' },
    { valeur: 'moderne',                  label: 'Moderne' },
    { valeur: 'fusion',                   label: 'Fusion' },
    { valeur: 'internationale',           label: 'Internationale' },
    { valeur: 'berbere',                  label: 'Berbère / Amazigh' },
];

const OPTIONS_DISPONIBLES = [
    'halal', 'vegetarien', 'vegan', 'sans_gluten',
    'menu_enfant', 'mechoui_speciality', 'casher_sur_demande',
];

function MonTraiteur() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [traiteur,    setTraiteur]    = useState(null);
    const [prestataire, setPrestataire] = useState(null);
    const [chargement,  setChargement]  = useState(true);
    const [sauvegarde,  setSauvegarde]  = useState(false);
    const [succes,      setSucces]      = useState(false);
    const [erreur,      setErreur]      = useState(null);

    // ── Champs prestataire ──
    const [nomEtablissement, setNomEtablissement] = useState('');
    const [description,      setDescription]      = useState('');
    const [villePrincipale,  setVillePrincipale]  = useState('');
    const [adresse,          setAdresse]          = useState('');

    // ── Champs traiteur ──
    const [typeCuisine,     setTypeCuisine]     = useState('marocaine_traditionnelle');
    const [minPersonnes,    setMinPersonnes]     = useState('');
    const [ratioService,    setRatioService]     = useState('');
    const [delaiMinJours,   setDelaiMinJours]    = useState(30);
    const [optionsSpeciales, setOptionsSpeciales] = useState([]);

    // ============================================
    // CHARGEMENT
    // ============================================
    useEffect(() => {
        api.get('/traiteurs/mon-traiteur')
            .then(res => {
                const t = res.data.traiteur;
                setTraiteur(t);

                if (t) {
                    const p = t.prestataire;
                    setPrestataire(p);
                    setNomEtablissement(p?.nom_etablissement || '');
                    setDescription(p?.description || '');
                    setVillePrincipale(p?.ville_principale || '');
                    setAdresse(p?.adresse || '');
                    setTypeCuisine(t.type_cuisine || 'marocaine_traditionnelle');
                    setMinPersonnes(t.min_personnes || '');
                    setRatioService(t.ratio_service || '');
                    setDelaiMinJours(t.delai_min_jours || 30);
                    setOptionsSpeciales(t.options_speciales || []);
                }
                setChargement(false);
            })
            .catch(() => setChargement(false));
    }, []);

    // ============================================
    // TOGGLE OPTION SPECIALE
    // ============================================
    const toggleOption = (option) => {
        setOptionsSpeciales(prev =>
            prev.includes(option)
                ? prev.filter(o => o !== option)
                : [...prev, option]
        );
    };

    // ============================================
    // SOUMISSION
    // ============================================
    const enregistrer = async (e) => {
        e.preventDefault();
        setErreur(null);
        setSauvegarde(true);

        try {
            await api.put(`/traiteurs/${traiteur.id}`, {
                nom_etablissement: nomEtablissement,
                description,
                ville_principale: villePrincipale,
                adresse,
                type_cuisine:     typeCuisine,
                min_personnes:    parseInt(minPersonnes),
                ratio_service:    ratioService || null,
                delai_min_jours:  parseInt(delaiMinJours),
                options_speciales: optionsSpeciales,
            });

            setSucces(true);
            setTimeout(() => setSucces(false), 3000);
        } catch (err) {
            setErreur(
                err.response?.data?.message ||
                'Une erreur est survenue. Réessayez.'
            );
        } finally {
            setSauvegarde(false);
        }
    };

    // ============================================
    // ETATS
    // ============================================
    if (chargement) {
        return (
            <div className="max-w-3xl mx-auto px-6 py-20 text-center">
                <p className="text-gris-texte">Chargement...</p>
            </div>
        );
    }

    if (!traiteur) {
        return (
            <div className="max-w-3xl mx-auto px-6 py-20 text-center">
                <p className="text-gris-texte mb-4">
                    Vous n'avez pas encore de profil traiteur.
                </p>
                <button
                    onClick={() => navigate('/dashboard-prestataire')}
                    className="text-sm text-de-primary hover:text-de-primary-hover"
                >
                    ← Retour au tableau de bord
                </button>
            </div>
        );
    }

    // ============================================
    // RENDU
    // ============================================
    return (
        <div className="max-w-3xl mx-auto px-6 py-10">

            <h1 className="font-titre text-3xl text-charbon mb-2">Mon traiteur</h1>
            <p className="text-gris-texte text-sm mb-8">
                Modifiez les informations de votre établissement.
            </p>

            <form onSubmit={enregistrer} className="space-y-8">

                {/* ── SECTION PRESTATAIRE ── */}
                <section className="bg-white border border-gris-bordure rounded-xl p-6 space-y-5">
                    <h2 className="font-titre text-lg text-charbon">
                        Informations générales
                    </h2>

                    <div>
                        <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                            Nom de l'établissement *
                        </label>
                        <input
                            type="text"
                            required
                            value={nomEtablissement}
                            onChange={e => setNomEtablissement(e.target.value)}
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                            Description
                        </label>
                        <textarea
                            rows={4}
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                                Ville *
                            </label>
                            <input
                                type="text"
                                required
                                value={villePrincipale}
                                onChange={e => setVillePrincipale(e.target.value)}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                                Adresse
                            </label>
                            <input
                                type="text"
                                value={adresse}
                                onChange={e => setAdresse(e.target.value)}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary"
                            />
                        </div>
                    </div>
                </section>

                {/* ── SECTION TRAITEUR ── */}
                <section className="bg-white border border-gris-bordure rounded-xl p-6 space-y-5">
                    <h2 className="font-titre text-lg text-charbon">
                        Détails du service traiteur
                    </h2>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                                Type de cuisine *
                            </label>
                            <select
                                value={typeCuisine}
                                onChange={e => setTypeCuisine(e.target.value)}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary bg-white"
                            >
                                {TYPES_CUISINE.map(t => (
                                    <option key={t.valeur} value={t.valeur}>
                                        {t.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                                Minimum de personnes *
                            </label>
                            <input
                                type="number"
                                required
                                min={1}
                                value={minPersonnes}
                                onChange={e => setMinPersonnes(e.target.value)}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                                Ratio service (ex: 1:15)
                            </label>
                            <input
                                type="text"
                                placeholder="1:15"
                                value={ratioService}
                                onChange={e => setRatioService(e.target.value)}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-1">
                                Délai minimum (jours)
                            </label>
                            <input
                                type="number"
                                min={1}
                                value={delaiMinJours}
                                onChange={e => setDelaiMinJours(e.target.value)}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm text-charbon focus:outline-none focus:ring-2 focus:ring-de-primary"
                            />
                        </div>
                    </div>

                    {/* Options spéciales */}
                    <div>
                        <label className="block text-xs font-medium text-charbon uppercase tracking-wide mb-3">
                            Options spéciales
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {OPTIONS_DISPONIBLES.map(option => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => toggleOption(option)}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
                                        optionsSpeciales.includes(option)
                                            ? 'bg-de-primary border-de-primary text-white'
                                            : 'bg-white border-gris-bordure text-gris-texte hover:border-de-primary'
                                    }`}
                                >
                                    <span>{optionsSpeciales.includes(option) ? '✓' : '+'}</span>
                                    <span className="capitalize">{option.replace(/_/g, ' ')}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── MESSAGES ── */}
                {erreur && (
                    <div className="p-4 rounded-lg bg-red-50 border border-rouge-occupe">
                        <p className="text-sm text-rouge-occupe">{erreur}</p>
                    </div>
                )}

                {succes && (
                    <div className="p-4 rounded-lg bg-[#F0FDF4] border border-vert-succes">
                        <p className="text-sm text-de-primary font-medium">
                            Modifications enregistrées ✓
                        </p>
                    </div>
                )}

                {/* ── BOUTON SAVE ── */}
                <button
                    type="submit"
                    disabled={sauvegarde}
                    className="w-full bg-de-primary text-white py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {sauvegarde ? 'Enregistrement...' : 'Enregistrer les modifications'}
                </button>

            </form>

            {/* ── SECTION PHOTOS ── */}
            {prestataire?.id && (
                <div className="mt-10">
                    <h2 className="font-titre text-xl text-charbon mb-4">Photos</h2>
                    <UploadPhotos prestataireId={prestataire.id} />
                </div>
            )}

        </div>
    );
}

export default MonTraiteur;