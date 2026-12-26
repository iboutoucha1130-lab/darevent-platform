import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// ============================================
// PAGE DE CONNEXION (/connexion)
// Formulaire simple : email + mot de passe + bouton connexion
// ============================================

function PageConnexion() {
    const navigate = useNavigate();
    const { connecter } = useAuth();

    const [formulaire, setFormulaire] = useState({
        email: '',
        password: '',
    });

    const [erreur, setErreur] = useState(null);
    const [chargement, setChargement] = useState(false);

    const soumettre = async (e) => {
        e.preventDefault();
        setErreur(null);
        setChargement(true);

        try {
            const user = await connecter(formulaire.email, formulaire.password);

            // Redirection selon le role
            if (user.role === 'prestataire') {
                navigate('/dashboard-prestataire');
            } else if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            if (err.response?.status === 422) {
                setErreur('Email ou mot de passe incorrect.');
            } else {
                setErreur('Erreur de connexion. Reessayez plus tard.');
            }
            setChargement(false);
        }
    };

    return (
        <div className="max-w-md mx-auto px-6 py-16">

            <div className="text-center mb-10">
                <h1 className="font-titre text-3xl text-charbon mb-2">
                    Bon retour
                </h1>
                <p className="text-gris-texte text-sm">
                    Connectez-vous a votre compte DarEvent
                </p>
            </div>

            <div className="bg-white border border-gris-bordure rounded-xl p-8">

                {erreur && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-rouge-occupe">
                        {erreur}
                    </div>
                )}

                <form onSubmit={soumettre} className="space-y-5">

                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            value={formulaire.email}
                            onChange={(e) => setFormulaire({ ...formulaire, email: e.target.value })}
                            required
                            className="w-full border border-gris-bordure rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-de-primary"
                            placeholder="exemple@email.com"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            value={formulaire.password}
                            onChange={(e) => setFormulaire({ ...formulaire, password: e.target.value })}
                            required
                            className="w-full border border-gris-bordure rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-de-primary"
                            placeholder="Votre mot de passe"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={chargement}
                        className="w-full bg-de-primary text-white py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50"
                    >
                        {chargement ? 'Connexion...' : 'Se connecter'}
                    </button>

                </form>

                <p className="mt-6 text-center text-sm text-gris-texte">
                    Pas encore de compte ?{' '}
                    <Link to="/inscription" className="text-de-primary hover:text-de-primary-hover font-medium">
                        Creer un compte
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default PageConnexion;