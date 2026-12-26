import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import CarteSalle from '../components/salles/CarteSalle';
import CarteLeaflet from '../components/salles/CarteLeaflet';

// ============================================
// PAGE DE RECHERCHE DES SALLES (/salles)
// Avec toggle Vue Liste / Vue Carte (Leaflet)
// ============================================

function RechercheSalles() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [filtres, setFiltres] = useState({
        ville: searchParams.get('ville') || '',
        capacite: searchParams.get('capacite') || '',
        budget_max: searchParams.get('budget_max') || '',
    });

    const [salles, setSalles] = useState([]);
    const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
    const [chargement, setChargement] = useState(true);
    const [page, setPage] = useState(1);
    const [vue, setVue] = useState('liste');

    useEffect(() => {
        setChargement(true);

        const params = { page, per_page: 12 };
        if (filtres.ville) params.ville = filtres.ville;
        if (filtres.capacite) params.capacite = filtres.capacite;
        if (filtres.budget_max) params.budget_max = filtres.budget_max;

        axios.get('/api/salles', { params })
            .then(response => {
                setSalles(response.data.data);
                setPagination({
                    current_page: response.data.current_page,
                    last_page: response.data.last_page,
                    total: response.data.total,
                });
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement salles :', err);
                setChargement(false);
            });
    }, [filtres, page]);

    const changerFiltre = (champ, valeur) => {
        const nouveaux = { ...filtres, [champ]: valeur };
        setFiltres(nouveaux);
        setPage(1);

        const nextParams = new URLSearchParams();
        if (nouveaux.ville) nextParams.set('ville', nouveaux.ville);
        if (nouveaux.capacite) nextParams.set('capacite', nouveaux.capacite);
        if (nouveaux.budget_max) nextParams.set('budget_max', nouveaux.budget_max);
        setSearchParams(nextParams, { replace: true });
    };

    const reinitialiserFiltres = () => {
        setFiltres({ ville: '', capacite: '', budget_max: '' });
        setSearchParams({}, { replace: true });
        setPage(1);
    };

    return (
        <div className="bg-de-bg-muted min-h-[calc(100vh-4rem)]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

                {/* En-tête + toggle Liste / Carte */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                        <h1 className="font-titre font-extrabold text-3xl text-de-heading mb-1">
                            Salles de réception
                        </h1>
                        <p className="text-sm text-de-text-muted">
                            {pagination.total > 0
                                ? `${pagination.total} salle${pagination.total > 1 ? 's' : ''} disponible${pagination.total > 1 ? 's' : ''} pour votre événement`
                                : 'Trouvez la salle idéale pour votre événement'
                            }
                        </p>
                    </div>

                    {/* Toggle segmenté Liste / Carte */}
                    <div className="inline-flex bg-white border border-de-border-strong rounded-md overflow-hidden shadow-sm self-start sm:self-auto">
                        <button
                            type="button"
                            onClick={() => setVue('liste')}
                            className={`px-4 py-2 text-sm font-titre font-semibold transition-colors ${
                                vue === 'liste'
                                    ? 'bg-de-primary text-white'
                                    : 'bg-white text-de-text hover:bg-de-bg-muted hover:text-de-heading'
                            }`}
                        >
                            Liste
                        </button>
                        <button
                            type="button"
                            onClick={() => setVue('carte')}
                            className={`px-4 py-2 text-sm font-titre font-semibold border-l border-de-border-strong transition-colors ${
                                vue === 'carte'
                                    ? 'bg-de-primary text-white'
                                    : 'bg-white text-de-text hover:bg-de-bg-muted hover:text-de-heading'
                            }`}
                        >
                            Carte
                        </button>
                    </div>
                </div>

                {/* Barre de filtres structurée */}
                <div className="bg-white border border-de-border rounded-lg shadow-de-card p-5 mb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                        <div>
                            <label htmlFor="filtre-ville" className="block text-[11px] font-titre font-bold text-de-text-muted uppercase tracking-wider mb-1.5">
                                Ville
                            </label>
                            <select
                                id="filtre-ville"
                                value={filtres.ville}
                                onChange={(e) => changerFiltre('ville', e.target.value)}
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
                            <label htmlFor="filtre-capacite" className="block text-[11px] font-titre font-bold text-de-text-muted uppercase tracking-wider mb-1.5">
                                Capacité min.
                            </label>
                            <select
                                id="filtre-capacite"
                                value={filtres.capacite}
                                onChange={(e) => changerFiltre('capacite', e.target.value)}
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

                        <div>
                            <label htmlFor="filtre-budget" className="block text-[11px] font-titre font-bold text-de-text-muted uppercase tracking-wider mb-1.5">
                                Budget max.
                            </label>
                            <select
                                id="filtre-budget"
                                value={filtres.budget_max}
                                onChange={(e) => changerFiltre('budget_max', e.target.value)}
                                className="w-full h-10 bg-white border border-de-border-strong rounded-md px-3 text-sm text-de-heading focus:outline-none focus:border-de-primary"
                            >
                                <option value="">Tous les budgets</option>
                                <option value="20000">Moins de 20 000 MAD</option>
                                <option value="30000">Moins de 30 000 MAD</option>
                                <option value="50000">Moins de 50 000 MAD</option>
                                <option value="80000">Moins de 80 000 MAD</option>
                            </select>
                        </div>

                        <div className="flex items-end">
                            <button
                                type="button"
                                onClick={reinitialiserFiltres}
                                className="w-full h-10 bg-white border border-de-border-strong text-de-text-muted hover:text-de-primary hover:border-de-primary rounded-md text-sm font-titre font-semibold transition-colors"
                            >
                                Réinitialiser
                            </button>
                        </div>

                    </div>
                </div>

                {/* Contenu */}
                {chargement ? (
                    <div className="text-center py-20 bg-white rounded-lg border border-de-border">
                        <p className="text-sm text-de-text-muted">Chargement des salles...</p>
                    </div>
                ) : salles.length === 0 ? (
                    <div className="text-center py-16 px-4 bg-white rounded-lg border border-de-border shadow-de-card">
                        <p className="font-titre font-bold text-lg text-de-heading mb-2">
                            Aucun résultat trouvé
                        </p>
                        <p className="text-sm text-de-text-muted mb-5">
                            Aucune salle ne correspond à vos critères actuels.
                        </p>
                        <button
                            type="button"
                            onClick={reinitialiserFiltres}
                            className="bg-de-primary text-white px-5 py-2 rounded-md text-sm font-titre font-semibold hover:bg-de-primary-hover transition-colors"
                        >
                            Réinitialiser les filtres
                        </button>
                    </div>
                ) : vue === 'carte' ? (
                    <CarteLeaflet salles={salles} hauteur={600} />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {salles.map(salle => (
                            <CarteSalle key={salle.id} salle={salle} />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {vue === 'liste' && pagination.last_page > 1 && (
                    <div className="flex items-center justify-center gap-3 mt-10">
                        <button
                            type="button"
                            onClick={() => setPage(page - 1)}
                            disabled={page === 1}
                            className="px-4 py-2 bg-white border border-de-border-strong rounded-md text-sm font-semibold text-de-heading disabled:opacity-40 disabled:cursor-not-allowed hover:border-de-heading transition-colors"
                        >
                            &larr; Précédent
                        </button>
                        <span className="text-sm text-de-text-muted">
                            Page <strong className="text-de-heading">{pagination.current_page}</strong> sur {pagination.last_page}
                        </span>
                        <button
                            type="button"
                            onClick={() => setPage(page + 1)}
                            disabled={page === pagination.last_page}
                            className="px-4 py-2 bg-white border border-de-border-strong rounded-md text-sm font-semibold text-de-heading disabled:opacity-40 disabled:cursor-not-allowed hover:border-de-heading transition-colors"
                        >
                            Suivant &rarr;
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default RechercheSalles;
