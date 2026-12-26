import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

// ============================================
// EN-TÊTE GLOBAL DAREVENT (style annuaire commercial)
// ============================================

function EnTete() {
    const { user, estConnecte, estCouple, estPrestataire, estAdmin, deconnecter } = useAuth();
    const navigate = useNavigate();
    const [menuOuvert, setMenuOuvert] = useState(false);
    const [menuMobileOuvert, setMenuMobileOuvert] = useState(false);

    const seDeconnecter = async () => {
        await deconnecter();
        setMenuOuvert(false);
        setMenuMobileOuvert(false);
        navigate('/');
    };

    const urlDashboard = estPrestataire
        ? '/dashboard-prestataire'
        : estAdmin
        ? '/admin'
        : '/dashboard';

    const libelleRole = user?.role === 'couple'
        ? 'Organisateur'
        : user?.role === 'prestataire'
        ? 'Prestataire'
        : user?.role === 'admin'
        ? 'Administrateur'
        : user?.role;

    const classeLien = ({ isActive }) =>
        `relative py-1 text-sm font-titre font-semibold transition-colors ${
            isActive
                ? 'text-de-primary after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-[18px] after:h-[2px] after:bg-de-primary'
                : 'text-de-text hover:text-de-primary'
        }`;

    return (
        <header className="bg-white border-b border-de-border sticky top-0 z-40 shadow-[0_1px_4px_rgba(26,29,36,0.05)]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

                {/* Logo */}
                <Link
                    to="/"
                    className="font-titre font-extrabold text-2xl tracking-tight text-de-heading hover:opacity-90 transition-opacity shrink-0"
                >
                    DarEvent<span className="text-de-primary">.</span>
                </Link>

                {/* Navigation centrale (desktop) */}
                <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
                    <NavLink to="/salles" className={classeLien}>
                        Salles
                    </NavLink>
                    <NavLink to="/traiteurs" className={classeLien}>
                        Traiteurs
                    </NavLink>
                    <NavLink to="/packs" className={classeLien}>
                        Packs
                    </NavLink>
                </nav>

                {/* Actions droite */}
                <div className="flex items-center gap-3">
                    {!estConnecte ? (
                        <>
                            <Link
                                to="/connexion"
                                className="hidden sm:inline-flex items-center px-3.5 py-2 text-sm font-titre font-semibold text-de-heading hover:text-de-primary transition-colors"
                            >
                                Connexion
                            </Link>
                            <Link
                                to="/inscription"
                                className="inline-flex items-center bg-de-primary text-white px-4 py-2 rounded-md text-sm font-titre font-semibold hover:bg-de-primary-hover transition-colors shadow-sm"
                            >
                                Inscription
                            </Link>
                        </>
                    ) : (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setMenuOuvert(!menuOuvert)}
                                className="flex items-center gap-2 text-sm font-semibold text-de-heading hover:text-de-primary transition-colors"
                                aria-expanded={menuOuvert}
                            >
                                <div className="w-9 h-9 rounded-full bg-de-primary text-white flex items-center justify-center font-titre font-bold text-sm">
                                    {user?.prenom?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <span className="hidden sm:inline">{user?.prenom}</span>
                                <span className="text-xs text-de-text-muted">&#9662;</span>
                            </button>

                            {menuOuvert && (
                                <>
                                    <div
                                        className="fixed inset-0 z-30"
                                        onClick={() => setMenuOuvert(false)}
                                    ></div>

                                    <div className="absolute right-0 top-12 w-60 bg-white border border-de-border rounded-lg shadow-de-card-hover z-40 py-2">
                                        <div className="px-4 py-2.5 border-b border-de-border">
                                            <p className="text-sm font-semibold text-de-heading">
                                                {user?.prenom} {user?.name}
                                            </p>
                                            <p className="text-xs text-de-text-muted truncate">{user?.email}</p>
                                            <span className="inline-block mt-1.5 text-[11px] font-semibold bg-de-primary-soft text-de-primary px-2 py-0.5 rounded-full">
                                                {libelleRole}
                                            </span>
                                        </div>

                                        <Link
                                            to={urlDashboard}
                                            onClick={() => setMenuOuvert(false)}
                                            className="block px-4 py-2 text-sm text-de-text hover:bg-de-bg-muted hover:text-de-heading transition-colors"
                                        >
                                            Mon tableau de bord
                                        </Link>

                                        {estCouple && (
                                            <>
                                                <Link
                                                    to="/favoris"
                                                    onClick={() => setMenuOuvert(false)}
                                                    className="block px-4 py-2 text-sm text-de-text hover:bg-de-bg-muted hover:text-de-heading transition-colors"
                                                >
                                                    Mes favoris
                                                </Link>
                                                <Link
                                                    to="/devis"
                                                    onClick={() => setMenuOuvert(false)}
                                                    className="block px-4 py-2 text-sm text-de-text hover:bg-de-bg-muted hover:text-de-heading transition-colors"
                                                >
                                                    Mes devis
                                                </Link>
                                            </>
                                        )}

                                        <div className="border-t border-de-border my-1"></div>

                                        <button
                                            type="button"
                                            onClick={seDeconnecter}
                                            className="block w-full text-left px-4 py-2 text-sm font-medium text-rouge-occupe hover:bg-de-danger-soft transition-colors"
                                        >
                                            Se déconnecter
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* Bouton menu mobile */}
                    <button
                        type="button"
                        onClick={() => setMenuMobileOuvert(!menuMobileOuvert)}
                        className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-de-border-strong text-de-heading hover:bg-de-bg-muted transition-colors"
                        aria-label="Ouvrir le menu de navigation"
                        aria-expanded={menuMobileOuvert}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            {menuMobileOuvert ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Menu mobile */}
            {menuMobileOuvert && (
                <div className="md:hidden border-t border-de-border bg-white px-4 py-3 space-y-1">
                    <NavLink
                        to="/salles"
                        onClick={() => setMenuMobileOuvert(false)}
                        className={({ isActive }) =>
                            `block px-3 py-2 rounded-md text-sm font-semibold ${
                                isActive ? 'bg-de-primary-soft text-de-primary' : 'text-de-text hover:bg-de-bg-muted'
                            }`
                        }
                    >
                        Salles
                    </NavLink>
                    <NavLink
                        to="/traiteurs"
                        onClick={() => setMenuMobileOuvert(false)}
                        className={({ isActive }) =>
                            `block px-3 py-2 rounded-md text-sm font-semibold ${
                                isActive ? 'bg-de-primary-soft text-de-primary' : 'text-de-text hover:bg-de-bg-muted'
                            }`
                        }
                    >
                        Traiteurs
                    </NavLink>
                    <NavLink
                        to="/packs"
                        onClick={() => setMenuMobileOuvert(false)}
                        className={({ isActive }) =>
                            `block px-3 py-2 rounded-md text-sm font-semibold ${
                                isActive ? 'bg-de-primary-soft text-de-primary' : 'text-de-text hover:bg-de-bg-muted'
                            }`
                        }
                    >
                        Packs
                    </NavLink>
                    {!estConnecte && (
                        <Link
                            to="/connexion"
                            onClick={() => setMenuMobileOuvert(false)}
                            className="block sm:hidden px-3 py-2 rounded-md text-sm font-semibold text-de-heading hover:bg-de-bg-muted"
                        >
                            Connexion
                        </Link>
                    )}
                </div>
            )}
        </header>
    );
}

export default EnTete;
