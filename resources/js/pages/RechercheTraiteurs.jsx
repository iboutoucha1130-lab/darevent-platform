import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CarteTraiteur from '../components/traiteurs/CarteTraiteur';

// ============================================
// PAGE DE RECHERCHE DES TRAITEURS (/traiteurs)
// Filtres : ville, type de cuisine, prix max par personne
// ============================================

function RechercheTraiteurs() {
    const [filtres, setFiltres] = useState({
        ville: '',
        type_cuisine: '',
        prix_max: '',
    });

    const [traiteurs, setTraiteurs] = useState([]);
    const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
    const [chargement, setChargement] = useState(true);
    const [page, setPage] = useState(1);

    useEffect(() => {
        setChargement(true);

        const params = { page, per_page: 12 };
        if (filtres.ville) params.ville = filtres.ville;
        if (filtres.type_cuisine) params.type_cuisine = filtres.type_cuisine;
        if (filtres.prix_max) params.prix_max = filtres.prix_max;

        axios.get('/api/traiteurs', { params })
            .then(response => {
                setTraiteurs(response.data.data);
                setPagination({
                    current_page: response.data.current_page,
                    last_page: response.data.last_page,
                    total: response.data.total,
                });
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement traiteurs :', err);
                setChargement(false);
            });
    }, [filtres, page]);

    const changerFiltre = (champ, valeur) => {
        setFiltres({ ...filtres, [champ]: valeur });
        setPage(1);
    };

    const reinitialiserFiltres = () => {
        setFiltres({ ville: '', type_cuisine: '', prix_max: '' });
        setPage(1);
    };

    return (
        <div className="bg-de-bg-muted min-h-[calc(100vh-4rem)]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

                <div className="mb-6">
                    <h1 className="font-titre font-extrabold text-3xl text-de-heading mb-1">
                        Traiteurs
                    </h1>
                    <p className="text-sm text-de-text-muted">
                        {pagination.total > 0
                            ? `${pagination.total} traiteur${pagination.total > 1 ? 's' : ''} disponible${pagination.total > 1 ? 's' : ''} pour votre événement`
                            : 'Trouvez le traiteur idéal pour votre événement'
                        }
                    </p>
                </div>

                {/* Barre de filtres */}
                <div className="bg-white border border-de-border rounded-lg shadow-de-card p-5 mb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                        <div>
                            <label htmlFor="traiteur-ville" className="block text-[11px] font-titre font-bold text-de-text-muted uppercase tracking-wider mb-1.5">
                                Ville
                            </label>
                            <select
                                id="traiteur-ville"
                                value={filtres.ville}
                                onChange={(e) => changerFiltre('ville', e.target.value)}
                                className="w-full h-10 bg-white border border-de-border-strong rounded-md px-3 text-sm text-de-heading focus:outline-none focus:border-de-primary"
                            >
                                <option value="">Toutes les villes</option>
                                <option value="Marrakech">Marrakech</option>
                                <option value="Casablanca">Casablanca</option>
                                <option value="Rabat">Rabat</option>
                                <option value="Fes">Fès</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="traiteur-cuisine" className="block text-[11px] font-titre font-bold text-de-text-muted uppercase tracking-wider mb-1.5">
                                Type de cuisine
                            </label>
                            <select
                                id="traiteur-cuisine"
                                value={filtres.type_cuisine}
                                onChange={(e) => changerFiltre('type_cuisine', e.target.value)}
                                className="w-full h-10 bg-white border border-de-border-strong rounded-md px-3 text-sm text-de-heading focus:outline-none focus:border-de-primary"
                            >
                                <option value="">Tous types</option>
                                <option value="marocain_traditionnel">Marocain traditionnel</option>
                                <option value="marocain_moderne">Marocain moderne</option>
                                <option value="international">International</option>
                                <option value="fusion">Fusion</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="traiteur-prix" className="block text-[11px] font-titre font-bold text-de-text-muted uppercase tracking-wider mb-1.5">
                                Prix max. / personne
                            </label>
                            <select
                                id="traiteur-prix"
                                value={filtres.prix_max}
                                onChange={(e) => changerFiltre('prix_max', e.target.value)}
                                className="w-full h-10 bg-white border border-de-border-strong rounded-md px-3 text-sm text-de-heading focus:outline-none focus:border-de-primary"
                            >
                                <option value="">Tous les budgets</option>
                                <option value="200">Moins de 200 MAD</option>
                                <option value="300">Moins de 300 MAD</option>
                                <option value="500">Moins de 500 MAD</option>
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

                {/* Grille */}
                {chargement ? (
                    <div className="text-center py-20 bg-white rounded-lg border border-de-border">
                        <p className="text-sm text-de-text-muted">Chargement des traiteurs...</p>
                    </div>
                ) : traiteurs.length === 0 ? (
                    <div className="text-center py-16 px-4 bg-white rounded-lg border border-de-border shadow-de-card">
                        <p className="font-titre font-bold text-lg text-de-heading mb-2">
                            Aucun résultat trouvé
                        </p>
                        <p className="text-sm text-de-text-muted mb-5">
                            Aucun traiteur ne correspond à vos critères actuels.
                        </p>
                        <button
                            type="button"
                            onClick={reinitialiserFiltres}
                            className="bg-de-primary text-white px-5 py-2 rounded-md text-sm font-titre font-semibold hover:bg-de-primary-hover transition-colors"
                        >
                            Réinitialiser les filtres
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {traiteurs.map(traiteur => (
                            <CarteTraiteur key={traiteur.id} traiteur={traiteur} />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {pagination.last_page > 1 && (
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

export default RechercheTraiteurs;
