import React from 'react';
import { Link } from 'react-router-dom';

// ============================================
// PIED DE PAGE DAREVENT (anthracite structuré)
// ============================================

function PiedDePage() {
    const annee = new Date().getFullYear();

    return (
        <footer className="bg-de-dark text-white mt-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">

                    {/* Colonne 1 : marque */}
                    <div>
                        <h3 className="font-titre font-extrabold text-xl tracking-tight text-white mb-3">
                            DarEvent<span className="text-de-primary">.</span>
                        </h3>
                        <p className="text-sm text-[#D1D5DB] leading-relaxed">
                            La plateforme marocaine pour organiser vos événements professionnels et privés avec les meilleurs prestataires.
                        </p>
                    </div>

                    {/* Colonne 2 : découvrir */}
                    <div>
                        <h4 className="font-titre font-semibold mb-4 text-xs uppercase tracking-wider text-[#9CA3AF]">
                            Découvrir
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/salles" className="text-[#E5E7EB] hover:text-white transition-colors">
                                    Salles de réception
                                </Link>
                            </li>
                            <li>
                                <Link to="/traiteurs" className="text-[#E5E7EB] hover:text-white transition-colors">
                                    Traiteurs
                                </Link>
                            </li>
                            <li>
                                <Link to="/packs" className="text-[#E5E7EB] hover:text-white transition-colors">
                                    Nos packs événementiels
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Colonne 3 : infos */}
                    <div>
                        <h4 className="font-titre font-semibold mb-4 text-xs uppercase tracking-wider text-[#9CA3AF]">
                            Infos
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/a-propos" className="text-[#E5E7EB] hover:text-white transition-colors">
                                    À propos
                                </Link>
                            </li>
                            <li>
                                <Link to="/comment-ca-marche" className="text-[#E5E7EB] hover:text-white transition-colors">
                                    Comment ça marche
                                </Link>
                            </li>
                            <li>
                                <Link to="/devenir-prestataire" className="text-[#E5E7EB] hover:text-white transition-colors">
                                    Devenir prestataire
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Colonne 4 : contact */}
                    <div>
                        <h4 className="font-titre font-semibold mb-4 text-xs uppercase tracking-wider text-[#9CA3AF]">
                            Contact
                        </h4>
                        <ul className="space-y-2.5 text-sm text-[#E5E7EB]">
                            <li>
                                <a href="mailto:contact@darevent.ma" className="hover:text-white transition-colors">
                                    contact@darevent.ma
                                </a>
                            </li>
                            <li>+212 5 24 00 00 00</li>
                            <li>Marrakech, Maroc</li>
                        </ul>
                    </div>

                </div>

                {/* Copyright */}
                <div className="border-t border-de-dark-muted pt-6 text-xs text-[#9CA3AF] flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p>&copy; {annee} DarEvent. Tous droits réservés.</p>
                    <p>Annuaire événementiel — Séminaires, conférences, galas et réceptions privées.</p>
                </div>
            </div>
        </footer>
    );
}

export default PiedDePage;
