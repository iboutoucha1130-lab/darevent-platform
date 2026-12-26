import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

// ============================================
// PAGE DES PACKS (/packs)
// Affiche les 3 packs (Essentiel, Confort, Premium) en grand
// avec tous les details : prix, prestations incluses, recommandations
// ============================================

function PagePacks() {
    const [packs, setPacks] = useState([]);
    const [chargement, setChargement] = useState(true);

    useEffect(() => {
        axios.get('/api/packs')
            .then(response => {
                setPacks(response.data.packs || []);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement packs :', err);
                setChargement(false);
            });
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            {/* En-tete */}
            <div className="text-center mb-12">
                <h1 className="font-titre text-4xl text-charbon mb-3">
                    Nos packs sur-mesure
                </h1>
                <p className="text-gris-texte max-w-2xl mx-auto">
                    Pourquoi choisir prestataire par prestataire alors qu'on peut vous proposer
                    des combinaisons optimales, deja negociees ? Decouvrez nos 3 formules.
                </p>
            </div>

            {chargement ? (
                <p className="text-center py-20 text-gris-texte">Chargement des packs...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {packs.map(pack => (
                        <div
                            key={pack.id}
                            className={`bg-white rounded-lg p-8 border-2 ${
                                pack.populaire ? 'border-de-primary shadow-lg' : 'border-gris-bordure'
                            } relative flex flex-col`}
                        >
                            {pack.populaire && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-de-primary text-white text-xs px-4 py-1 rounded-full font-medium">
                                    Le plus populaire
                                </span>
                            )}

                            {/* En-tete du pack */}
                            <div className="mb-6">
                                <h2 className="font-titre text-3xl text-charbon mb-2">{pack.nom}</h2>
                                <p className="text-sm text-gris-texte min-h-[60px]">{pack.description}</p>
                            </div>

                            {/* Fourchette de prix */}
                            <div className="mb-6 pb-6 border-b border-gris-bordure">
                                <p className="text-xs text-gris-texte uppercase tracking-wide mb-1">A partir de</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="font-titre text-4xl text-de-primary">
                                        {parseInt(pack.prix_min).toLocaleString()}
                                    </span>
                                    <span className="text-sm text-gris-texte">MAD</span>
                                </div>
                                <p className="text-xs text-de-primary mt-1 font-medium">
                                    Economisez jusqu'a {parseFloat(pack.reduction_pct).toFixed(0)}%
                                </p>
                            </div>

                            {/* Recommandations */}
                            <div className="mb-6">
                                <p className="text-xs uppercase tracking-wide text-gris-texte mb-2">Ideal pour</p>
                                <p className="text-sm text-charbon">
                                    {pack.nb_invites_min} a {pack.nb_invites_max} invites
                                </p>
                            </div>

                            {/* Prestations incluses */}
                            <div className="mb-8 flex-1">
                                <p className="text-xs uppercase tracking-wide text-gris-texte mb-3">Inclus dans le pack</p>
                                <ul className="space-y-3">
                                    {pack.items?.map(item => (
                                        <li key={item.id} className="flex items-start gap-2 text-sm">
                                            <span className="text-de-primary mt-0.5">&#10003;</span>
                                            <span className="text-gris-texte">{item.description}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <button
                                onClick={() => alert('La selection de pack sera disponible apres connexion. Phase 13 a venir.')}
                                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                                    pack.populaire
                                        ? 'bg-de-primary text-white hover:bg-de-primary-hover'
                                        : 'bg-de-primary text-white hover:bg-de-primary-hover'
                                }`}
                            >
                                Choisir ce pack
                            </button>

                        </div>
                    ))}
                </div>
            )}

            {/* Footnote rassurance */}
            <div className="mt-16 text-center">
                <p className="text-sm text-gris-texte">
                    Vous préférez composer votre événement pièce par pièce ?
                </p>
                <div className="flex items-center justify-center gap-4 mt-3">
                    <Link to="/salles" className="text-de-primary hover:text-de-primary-hover text-sm font-medium">
                        Voir les salles &rarr;
                    </Link>
                    <span className="text-gris-bordure">|</span>
                    <Link to="/traiteurs" className="text-de-primary hover:text-de-primary-hover text-sm font-medium">
                        Voir les traiteurs &rarr;
                    </Link>
                </div>
            </div>

        </div>
    );
}

export default PagePacks;