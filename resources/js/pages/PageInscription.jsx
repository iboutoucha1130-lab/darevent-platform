import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// ============================================
// PAGE D'INSCRIPTION (/inscription)
// 2 etapes :
// 1. Choix du role (couple ou prestataire)
// 2. Formulaire adapte au role
// ============================================

function PageInscription() {
    const navigate = useNavigate();
    const { inscrire } = useAuth();

    // Etape : 1 = choix du role, 2 = formulaire
    const [etape, setEtape] = useState(1);
    const [role, setRole] = useState(null);

    const [formulaire, setFormulaire] = useState({
        prenom: '',
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        telephone: '',
        ville: '',
        // Champs specifiques couple
        date_mariage: '',
        prenom_conjoint: '',
    });

    const [erreur, setErreur] = useState(null);
    const [chargement, setChargement] = useState(false);

    const choisirRole = (r) => {
        setRole(r);
        setEtape(2);
    };

    const changer = (champ, valeur) => {
        setFormulaire({ ...formulaire, [champ]: valeur });
    };

    const soumettre = async (e) => {
        e.preventDefault();
        setErreur(null);
        setChargement(true);

        // Validation cote client
        if (formulaire.password !== formulaire.password_confirmation) {
            setErreur('Les deux mots de passe ne correspondent pas.');
            setChargement(false);
            return;
        }

        try {
            const donnees = {
                ...formulaire,
                role,
            };

            const user = await inscrire(donnees);

            // Redirection selon le role
            if (user.role === 'prestataire') {
                navigate('/dashboard-prestataire');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            if (err.response?.data?.errors) {
                // Erreurs de validation Laravel : on prend la premiere
                const premiere = Object.values(err.response.data.errors)[0][0];
                setErreur(premiere);
            } else if (err.response?.data?.message) {
                setErreur(err.response.data.message);
            } else {
                setErreur('Erreur d\'inscription. Reessayez plus tard.');
            }
            setChargement(false);
        }
    };

    // ============================================
    // ETAPE 1 : CHOIX DU ROLE
    // ============================================
    if (etape === 1) {
        return (
            <div className="max-w-2xl mx-auto px-6 py-16">

                <div className="text-center mb-10">
                    <h1 className="font-titre text-3xl text-charbon mb-2">
                        Creer un compte
                    </h1>
                    <p className="text-gris-texte text-sm">
                        Vous etes...
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Couple */}
                    <button
                        onClick={() => choisirRole('couple')}
                        className="bg-white border-2 border-gris-bordure hover:border-de-primary rounded-xl p-8 text-left transition-colors group"
                    >
                        <div className="w-14 h-14 mb-4 rounded-full bg-de-primary text-ivoire flex items-center justify-center font-titre text-2xl group-hover:bg-de-primary-hover transition-colors">
                            &#9825;
                        </div>
                        <h3 className="font-titre text-xl text-charbon mb-2">Organisateur / Client</h3>
                        <p className="text-sm text-gris-texte">
                            Vous organisez un événement. Trouvez les meilleurs prestataires
                            et gerez votre budget en un seul endroit.
                        </p>
                    </button>

                    {/* Prestataire */}
                    <button
                        onClick={() => choisirRole('prestataire')}
                        className="bg-white border-2 border-gris-bordure hover:border-de-primary rounded-xl p-8 text-left transition-colors group"
                    >
                        <div className="w-14 h-14 mb-4 rounded-full bg-de-primary text-white flex items-center justify-center font-titre text-2xl group-hover:bg-de-primary-hover transition-colors">
                            &#9788;
                        </div>
                        <h3 className="font-titre text-xl text-charbon mb-2">Un prestataire</h3>
                        <p className="text-sm text-gris-texte">
                            Salle, traiteur, photographe... Recevez des demandes
                            de devis qualifiees toute l'annee.
                        </p>
                    </button>

                </div>

                <p className="mt-8 text-center text-sm text-gris-texte">
                    Vous avez deja un compte ?{' '}
                    <Link to="/connexion" className="text-de-primary hover:text-de-primary-hover font-medium">
                        Se connecter
                    </Link>
                </p>

            </div>
        );
    }

    // ============================================
    // ETAPE 2 : FORMULAIRE
    // ============================================
    return (
        <div className="max-w-md mx-auto px-6 py-12">

            <button
                onClick={() => setEtape(1)}
                className="text-sm text-gris-texte hover:text-charbon mb-6 transition-colors"
            >
                &larr; Choisir un autre role
            </button>

            <div className="text-center mb-8">
                <h1 className="font-titre text-3xl text-charbon mb-2">
                    {role === 'couple' ? 'Inscription organisateur' : 'Inscription prestataire'}
                </h1>
                <p className="text-gris-texte text-sm">
                    {role === 'couple'
                        ? 'Créez votre espace pour organiser vos événements'
                        : 'Inscrivez-vous comme prestataire événementiel'
                    }
                </p>
            </div>

            <div className="bg-white border border-gris-bordure rounded-xl p-8">

                {erreur && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-rouge-occupe">
                        {erreur}
                    </div>
                )}

                <form onSubmit={soumettre} className="space-y-4">

                    {/* Prenom + Nom */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Prenom
                            </label>
                            <input
                                type="text"
                                value={formulaire.prenom}
                                onChange={(e) => changer('prenom', e.target.value)}
                                required
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Nom
                            </label>
                            <input
                                type="text"
                                value={formulaire.name}
                                onChange={(e) => changer('name', e.target.value)}
                                required
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            value={formulaire.email}
                            onChange={(e) => changer('email', e.target.value)}
                            required
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                            placeholder="exemple@email.com"
                        />
                    </div>

                    {/* Telephone */}
                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Telephone
                        </label>
                        <input
                            type="tel"
                            value={formulaire.telephone}
                            onChange={(e) => changer('telephone', e.target.value)}
                            required
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                            placeholder="+212 6 12 34 56 78"
                        />
                    </div>

                    {/* Ville */}
                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Ville
                        </label>
                        <select
                            value={formulaire.ville}
                            onChange={(e) => changer('ville', e.target.value)}
                            required
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                        >
                            <option value="">Choisir une ville</option>
                            <option value="Marrakech">Marrakech</option>
                            <option value="Casablanca">Casablanca</option>
                            <option value="Rabat">Rabat</option>
                            <option value="Fes">Fes</option>
                            <option value="Tanger">Tanger</option>
                            <option value="Agadir">Agadir</option>
                        </select>
                    </div>

                    {/* Champs specifiques couple */}
                    {role === 'couple' && (
                        <>
                            <div>
                                <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                    Contact secondaire
                                </label>
                                <input
                                    type="text"
                                    value={formulaire.prenom_conjoint}
                                    onChange={(e) => changer('prenom_conjoint', e.target.value)}
                                    className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                    Date de l'événement (si connue)
                                </label>
                                <input
                                    type="date"
                                    value={formulaire.date_mariage}
                                    onChange={(e) => changer('date_mariage', e.target.value)}
                                    className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                />
                            </div>
                        </>
                    )}

                    {/* Mot de passe + confirmation */}
                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            value={formulaire.password}
                            onChange={(e) => changer('password', e.target.value)}
                            required
                            minLength={6}
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                            placeholder="6 caracteres minimum"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                            Confirmer le mot de passe
                        </label>
                        <input
                            type="password"
                            value={formulaire.password_confirmation}
                            onChange={(e) => changer('password_confirmation', e.target.value)}
                            required
                            className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={chargement}
                        className="w-full bg-de-primary text-white py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50 mt-2"
                    >
                        {chargement ? 'Inscription...' : 'Creer mon compte'}
                    </button>

                </form>

                <p className="mt-6 text-center text-sm text-gris-texte">
                    Deja un compte ?{' '}
                    <Link to="/connexion" className="text-de-primary hover:text-de-primary-hover font-medium">
                        Se connecter
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default PageInscription;