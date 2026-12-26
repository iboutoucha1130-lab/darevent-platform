import React, { useState, useEffect } from 'react';
import api from '../services/api';

// ============================================
// PAGE ADMIN (/admin)
// 3 sections : stats globales, prestataires en attente, utilisateurs
// Reservee aux admins (verifie cote frontend + backend)
// ============================================

function PageAdmin() {
    const [stats, setStats] = useState(null);
    const [prestatairesEnAttente, setPrestatairesEnAttente] = useState([]);
    const [utilisateurs, setUtilisateurs] = useState([]);
    const [chargement, setChargement] = useState(true);

    const chargerDonnees = async () => {
        setChargement(true);
        try {
            const [reponseStats, reponseAttente, reponseUsers] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/admin/prestataires/en-attente'),
                api.get('/admin/utilisateurs'),
            ]);

            setStats(reponseStats.data);
            setPrestatairesEnAttente(reponseAttente.data.prestataires || []);
            setUtilisateurs(reponseUsers.data.data || []);
            setChargement(false);
        } catch (err) {
            console.error('Erreur chargement admin :', err);
            setChargement(false);
        }
    };

    useEffect(() => {
        chargerDonnees();
    }, []);

    const validerPrestataire = async (id) => {
        if (! confirm('Confirmer la validation de ce prestataire ?')) return;

        try {
            await api.put(`/admin/prestataires/${id}/valider`);
            // Recharger les donnees
            chargerDonnees();
        } catch (err) {
            console.error('Erreur validation :', err);
            alert('Erreur lors de la validation. Reessayez.');
        }
    };

    const formaterDate = (dateStr) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleDateString('fr-FR', {
            day: 'numeric', month: 'short', year: 'numeric',
        });
    };

    const couleurRole = (role) => {
        const styles = {
            couple: 'bg-de-primary-soft text-de-primary',
            prestataire: 'bg-de-primary bg-opacity-10 text-de-primary',
            admin: 'bg-charbon bg-opacity-10 text-charbon',
        };
        return styles[role] || 'bg-gray-100 text-gris-texte';
    };

    if (chargement) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                <p className="text-gris-texte">Chargement du panneau d'administration...</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            {/* En-tete */}
            <div className="mb-10">
                <h1 className="font-titre text-4xl text-charbon mb-2">
                    Panneau d'administration
                </h1>
                <p className="text-gris-texte">
                    Vue d'ensemble de la plateforme DarEvent.
                </p>
            </div>

            {/* ============================================
                SECTION 1 : STATS GLOBALES
                ============================================ */}
            <section className="mb-12">
                <h2 className="font-titre text-xl text-charbon mb-4">Statistiques</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white border border-gris-bordure rounded-xl p-5">
                        <p className="text-xs text-gris-texte uppercase tracking-wide mb-2">Organisateurs</p>
                        <p className="font-titre text-3xl text-de-primary">{stats?.nb_couples || 0}</p>
                    </div>

                    <div className="bg-white border border-gris-bordure rounded-xl p-5">
                        <p className="text-xs text-gris-texte uppercase tracking-wide mb-2">Prestataires</p>
                        <p className="font-titre text-3xl text-de-primary">
                            {stats?.nb_prestataires_verifies || 0}
                            <span className="text-sm text-gris-texte ml-1">
                                / {stats?.nb_prestataires || 0}
                            </span>
                        </p>
                        {stats?.nb_prestataires_en_attente > 0 && (
                            <p className="text-xs text-orange-attention mt-1">
                                {stats.nb_prestataires_en_attente} en attente
                            </p>
                        )}
                    </div>

                    <div className="bg-white border border-gris-bordure rounded-xl p-5">
                        <p className="text-xs text-gris-texte uppercase tracking-wide mb-2">Devis</p>
                        <p className="font-titre text-3xl text-de-primary">
                            {stats?.nb_devis_total || 0}
                        </p>
                        {stats?.nb_devis_acceptes > 0 && (
                            <p className="text-xs text-de-primary mt-1">
                                {stats.nb_devis_acceptes} accepte{stats.nb_devis_acceptes > 1 ? 's' : ''}
                            </p>
                        )}
                    </div>

                    <div className="bg-white border border-gris-bordure rounded-xl p-5">
                        <p className="text-xs text-gris-texte uppercase tracking-wide mb-2">Conversations IA</p>
                        <p className="font-titre text-3xl text-de-primary">
                            {stats?.nb_conversations_ia || 0}
                        </p>
                    </div>
                </div>
            </section>

            {/* ============================================
                SECTION 2 : PRESTATAIRES EN ATTENTE DE VALIDATION
                ============================================ */}
            <section className="mb-12">
                <h2 className="font-titre text-xl text-charbon mb-4">
                    Prestataires en attente ({prestatairesEnAttente.length})
                </h2>

                {prestatairesEnAttente.length === 0 ? (
                    <div className="bg-white border border-gris-bordure rounded-xl p-8 text-center">
                        <p className="text-sm text-gris-texte">
                            Aucun prestataire en attente de validation.
                        </p>
                    </div>
                ) : (
                    <div className="bg-white border border-gris-bordure rounded-xl overflow-hidden">
                        <ul className="divide-y divide-gris-bordure">
                            {prestatairesEnAttente.map(p => (
                                <li key={p.id} className="p-5 flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-charbon">{p.nom_etablissement}</p>
                                        <p className="text-xs text-gris-texte mt-1">
                                            {p.type} - {p.ville_principale} - inscrit le {formaterDate(p.created_at)}
                                        </p>
                                        <p className="text-xs text-gris-texte mt-1">
                                            Contact : {p.user?.prenom} {p.user?.name} ({p.user?.email})
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => validerPrestataire(p.id)}
                                        className="bg-de-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-de-primary-hover transition-colors"
                                    >
                                        Valider
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>

            {/* ============================================
                SECTION 3 : LISTE DES UTILISATEURS
                ============================================ */}
            <section>
                <h2 className="font-titre text-xl text-charbon mb-4">
                    Utilisateurs ({utilisateurs.length} affiches)
                </h2>

                <div className="bg-white border border-gris-bordure rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-de-bg-muted">
                            <tr>
                                <th className="text-left px-5 py-3 text-xs uppercase tracking-wide text-gris-texte font-medium">Nom</th>
                                <th className="text-left px-5 py-3 text-xs uppercase tracking-wide text-gris-texte font-medium">Email</th>
                                <th className="text-left px-5 py-3 text-xs uppercase tracking-wide text-gris-texte font-medium">Role</th>
                                <th className="text-left px-5 py-3 text-xs uppercase tracking-wide text-gris-texte font-medium">Ville</th>
                                <th className="text-left px-5 py-3 text-xs uppercase tracking-wide text-gris-texte font-medium">Inscrit le</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gris-bordure">
                            {utilisateurs.map(u => (
                                <tr key={u.id} className="hover:bg-de-bg-muted transition-colors">
                                    <td className="px-5 py-3 font-medium text-charbon">
                                        {u.prenom} {u.name}
                                    </td>
                                    <td className="px-5 py-3 text-gris-texte">
                                        {u.email}
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${couleurRole(u.role)}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-gris-texte">
                                        {u.ville || '-'}
                                    </td>
                                    <td className="px-5 py-3 text-gris-texte">
                                        {formaterDate(u.created_at)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    );
}

export default PageAdmin;