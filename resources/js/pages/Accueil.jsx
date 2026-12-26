import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CarteSalle from '../components/salles/CarteSalle';

// ============================================
// PAGE D'ACCUEIL DAREVENT (style annuaire événementiel)
// Sections : Hero + recherche rapide, Comment ça marche,
// Packs événementiels, Salles populaires
// ============================================

function Accueil() {
    const navigate = useNavigate();
    const [packs, setPacks] = useState([]);
    const [salles, setSalles] = useState([]);
    const [chargement, setChargement] = useState(true);

    // Recherche rapide (redirige vers /salles avec query params)
    const [ville, setVille] = useState('');
    const [capacite, setCapacite] = useState('');

    useEffect(() => {
        Promise.all([
            axios.get('/api/packs'),
            axios.get('/api/salles?per_page=6'),
        ])
            .then(([reponsePacks, reponseSalles]) => {
                const listePacks = reponsePacks.data.packs || [];
                const listeSalles = reponseSalles.data.data || [];
                setPacks(listePacks);
                setSalles(listeSalles);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement accueil :', err);
                setChargement(false);
            });
    }, []);

    const rechercher = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (ville) params.set('ville', ville);
        if (capacite) params.set('capacite', capacite);
        const query = params.toString();
        navigate(query ? `/salles?${query}` : '/salles');
    };

    return (
        <div>

            {/* ============================================
                SECTION 1 : HERO + BARRE DE RECHERCHE RAPIDE
                ============================================ */}
            <section className="bg-de-dark bg-gradient-to-b from-de-dark to-[#252C36] text-white py-16 md:py-20 px-4 sm:px-6 border-b border-de-dark-muted">
                <div className="max-w-5xl mx-auto text-center">
                    <span className="inline-block mb-4 px-3 py-1 rounded-full bg-de-dark-muted text-[#CBD5E1] text-xs font-titre font-semibold uppercase tracking-wider">
                        Annuaire événementiel au Maroc
                    </span>
                    <h1 className="font-titre font-extrabold text-3xl sm:text-5xl text-white mb-5 leading-tight tracking-tight">
                        Trouvez la salle idéale pour<br className="hidden sm:inline" />{' '}
                        <span className="text-[#FB5683]">votre événement.</span>
                    </h1>
                    <p className="text-base sm:text-lg text-[#E2E8F0] mb-9 max-w-2xl mx-auto leading-relaxed">
                        Séminaires, conférences, galas d’entreprise et réceptions privées : comparez salles, traiteurs et packs vérifiés en quelques clics.
                    </p>

                    {/* Barre de recherche façon annuaire */}
                    <form
                        onSubmit={rechercher}
                        className="bg-white rounded-lg p-3 sm:p-4 shadow-de-card-hover max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 text-left"
                    >
                        <div>
                            <label htmlFor="hero-ville" className="block text-[11px] font-titre font-bold uppercase tracking-wider text-de-text-muted mb-1">
                                Ville
                            </label>
                            <select
                                id="hero-ville"
                                value={ville}
                                onChange={(e) => setVille(e.target.value)}
                                className="w-full h-10 bg-white border border-de-border-strong rounded-md px-3 text-sm text-de-heading focus:outline-none focus:border-de-primary"
                            >
                                <option value="">Toutes les villes</option>
                                <option value="Marrakech">Marrakech</option>
                                <option value="Casablanca">Casablanca</option>
                                <option value="Rabat">Rabat</option>
                                <option value="Fes">Fès</option>
                                <option value="Tanger">Tanger</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="hero-capacite" className="block text-[11px] font-titre font-bold uppercase tracking-wider text-de-text-muted mb-1">
                                Capacité
                            </label>
                            <select
                                id="hero-capacite"
                                value={capacite}
                                onChange={(e) => setCapacite(e.target.value)}
                                className="w-full h-10 bg-white border border-de-border-strong rounded-md px-3 text-sm text-de-heading focus:outline-none focus:border-de-primary"
                            >
                                <option value="">Toute capacité</option>
                                <option value="50">50+ participants</option>
                                <option value="100">100+ participants</option>
                                <option value="150">150+ participants</option>
                                <option value="200">200+ participants</option>
                                <option value="300">300+ participants</option>
                            </select>
                        </div>

                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="w-full h-10 bg-de-primary text-white rounded-md font-titre font-bold text-sm hover:bg-de-primary-hover transition-colors"
                            >
                                Rechercher
                            </button>
                        </div>
                    </form>

                    {/* Raccourcis secondaires */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
                        <Link to="/salles" className="text-[#E5E7EB] hover:text-white underline underline-offset-4 transition-colors">
                            Parcourir toutes les salles
                        </Link>
                        <span className="text-[#6B7280]">&bull;</span>
                        <Link to="/traiteurs" className="text-[#E5E7EB] hover:text-white underline underline-offset-4 transition-colors">
                            Découvrir les traiteurs
                        </Link>
                        <span className="text-[#6B7280]">&bull;</span>
                        <Link to="/packs" className="text-[#E5E7EB] hover:text-white underline underline-offset-4 transition-colors">
                            Voir les packs événementiels
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============================================
                SECTION 2 : COMMENT ÇA MARCHE
                ============================================ */}
            <section className="py-14 px-4 sm:px-6 bg-white border-b border-de-border">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="font-titre font-bold text-2xl sm:text-3xl text-de-heading mb-2">
                            Comment ça marche ?
                        </h2>
                        <p className="text-sm text-de-text-muted">
                            Trois étapes simples pour réserver vos prestataires en toute sérénité.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="de-card p-6 text-center">
                            <div className="w-11 h-11 mx-auto mb-4 rounded-md bg-de-primary-soft text-de-primary flex items-center justify-center font-titre font-extrabold text-lg">
                                1
                            </div>
                            <h3 className="font-titre font-bold text-lg text-de-heading mb-2">Comparez</h3>
                            <p className="text-sm text-de-text-muted leading-relaxed">
                                Parcourez les salles, traiteurs et packs vérifiés à Marrakech, Casablanca, Rabat et partout au Maroc.
                            </p>
                        </div>

                        <div className="de-card p-6 text-center">
                            <div className="w-11 h-11 mx-auto mb-4 rounded-md bg-de-primary-soft text-de-primary flex items-center justify-center font-titre font-extrabold text-lg">
                                2
                            </div>
                            <h3 className="font-titre font-bold text-lg text-de-heading mb-2">Demandez un devis</h3>
                            <p className="text-sm text-de-text-muted leading-relaxed">
                                Envoyez vos besoins précis en quelques clics et recevez les propositions des prestataires sous 48h.
                            </p>
                        </div>

                        <div className="de-card p-6 text-center">
                            <div className="w-11 h-11 mx-auto mb-4 rounded-md bg-de-primary-soft text-de-primary flex items-center justify-center font-titre font-extrabold text-lg">
                                3
                            </div>
                            <h3 className="font-titre font-bold text-lg text-de-heading mb-2">Réservez</h3>
                            <p className="text-sm text-de-text-muted leading-relaxed">
                                Validez le devis retenu : votre date est automatiquement bloquée dans le calendrier du prestataire.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================
                SECTION 3 : PACKS ÉVÉNEMENTIELS
                ============================================ */}
            <section className="py-14 px-4 sm:px-6 bg-de-bg-muted border-b border-de-border">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
                        <div>
                            <h2 className="font-titre font-bold text-2xl sm:text-3xl text-de-heading mb-1">
                                Packs événementiels
                            </h2>
                            <p className="text-sm text-de-text-muted">
                                Formules clés en main (salle, traiteur, prestations) au meilleur tarif.
                            </p>
                        </div>
                        <Link
                            to="/packs"
                            className="text-sm font-titre font-semibold text-de-primary hover:text-de-primary-hover transition-colors"
                        >
                            Comparer les packs &rarr;
                        </Link>
                    </div>

                    {chargement ? (
                        <p className="text-center text-de-text-muted py-8">Chargement des packs...</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {packs.slice(0, 3).map(pack => (
                                <div
                                    key={pack.id}
                                    className={`bg-white rounded-lg p-7 border flex flex-col relative shadow-de-card transition-all hover:-translate-y-0.5 hover:shadow-de-card-hover ${
                                        pack.populaire ? 'border-de-primary ring-1 ring-de-primary' : 'border-de-border'
                                    }`}
                                >
                                    {pack.populaire && (
                                        <span className="absolute -top-3 left-5 bg-de-primary text-white text-[11px] px-3 py-0.5 rounded-full font-titre font-bold uppercase tracking-wide">
                                            Populaire
                                        </span>
                                    )}

                                    <h3 className="font-titre font-bold text-xl text-de-heading mb-2">{pack.nom}</h3>
                                    <p className="text-sm text-de-text-muted mb-5 min-h-[44px] leading-relaxed">{pack.description}</p>

                                    <div className="mb-5 pb-5 border-b border-de-border">
                                        <p className="text-[11px] font-semibold text-de-text-muted uppercase tracking-wider mb-1">À partir de</p>
                                        <div className="flex items-baseline gap-1.5">
                                            <span className="font-titre font-extrabold text-3xl text-de-heading">
                                                {parseInt(pack.prix_min).toLocaleString()}
                                            </span>
                                            <span className="text-xs font-semibold text-de-text-muted">MAD</span>
                                        </div>
                                        <span className="inline-block mt-2 text-xs font-semibold bg-de-primary-soft text-de-primary px-2 py-0.5 rounded-full">
                                            -{parseFloat(pack.reduction_pct).toFixed(0)}% vs séparé
                                        </span>
                                    </div>

                                    <div className="mb-6 space-y-2 flex-1">
                                        {pack.items?.map(item => (
                                            <div key={item.id} className="flex items-start gap-2 text-sm">
                                                <span className="text-vert-succes font-bold mt-0.5">&#10003;</span>
                                                <span className="text-de-text">{item.description}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        to="/packs"
                                        className={`block text-center py-2.5 rounded-md text-sm font-titre font-semibold transition-colors ${
                                            pack.populaire
                                                ? 'bg-de-primary text-white hover:bg-de-primary-hover'
                                                : 'bg-white text-de-heading border border-de-border-strong hover:bg-de-bg-muted hover:border-de-heading'
                                        }`}
                                    >
                                        Voir le détail
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* ============================================
                SECTION 4 : SALLES POPULAIRES
                ============================================ */}
            <section className="py-14 px-4 sm:px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
                        <div>
                            <h2 className="font-titre font-bold text-2xl sm:text-3xl text-de-heading mb-1">
                                Salles populaires
                            </h2>
                            <p className="text-sm text-de-text-muted">
                                Découvrez notre sélection de salles de réception et lieux d’événements.
                            </p>
                        </div>
                        <Link
                            to="/salles"
                            className="text-sm font-titre font-semibold text-de-primary hover:text-de-primary-hover transition-colors"
                        >
                            Voir toutes les salles &rarr;
                        </Link>
                    </div>

                    {chargement ? (
                        <p className="text-center text-de-text-muted py-8">Chargement des salles...</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {salles.map(salle => (
                                <CarteSalle key={salle.id} salle={salle} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

        </div>
    );
}

export default Accueil;
