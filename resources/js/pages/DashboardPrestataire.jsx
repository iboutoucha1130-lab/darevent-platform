import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import StatsCartes from '../components/prestataire/StatsCartes';
import ListeDevisRecus from '../components/prestataire/ListeDevisRecus';

// ============================================
// DASHBOARD PRESTATAIRE (/dashboard-prestataire)
// Tableau de bord pour les prestataires (salles, traiteurs, etc.)
// ============================================

function DashboardPrestataire() {
    const { user } = useAuth();

    const [prestataire, setPrestataire] = useState(null);

    const [statsDevis, setStatsDevis] = useState({
        total: 0,
        en_attente: 0,
        acceptes: 0,
    });

    const [chargement, setChargement] = useState(true);

    // Charger les infos du prestataire et les stats
    const chargerDonnees = async () => {
        try {
            // Recuperer les devis recus
            const reponseDevis = await api.get('/devis/recus');

            const devis =
                reponseDevis.data.devis ||
                reponseDevis.data.data ||
                reponseDevis.data ||
                [];

            const liste = Array.isArray(devis) ? devis : [];

            const stats = {
                total: liste.length,
                en_attente: liste.filter(
                    (d) => d.statut === 'envoye' || d.statut === 'en_attente'
                ).length,
                acceptes: liste.filter(
                    (d) => d.statut === 'accepte'
                ).length,
            };

            setStatsDevis(stats);

            // Recuperer les infos du prestataire via /me
            const reponseUser = await api.get('/me');

            const donneesUser =
                reponseUser.data.user || reponseUser.data;

            setPrestataire(donneesUser.prestataire || null);

        } catch (err) {
            console.error(
                'Erreur chargement dashboard prestataire :',
                err
            );
        } finally {
            setChargement(false);
        }
    };

    useEffect(() => {
        chargerDonnees();
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            {/* En-tete */}
            <div className="mb-10">
                <h1 className="font-titre text-4xl text-charbon mb-2">
                    Bonjour {user?.prenom}
                </h1>

                <p className="text-gris-texte">
                    {prestataire?.nom_etablissement
                        ? `Tableau de bord de ${prestataire.nom_etablissement}`
                        : 'Votre tableau de bord prestataire'}
                </p>
            </div>

            {chargement ? (
                <p className="text-center py-20 text-gris-texte">
                    Chargement...
                </p>
            ) : (
                <div className="space-y-8">

                    {/* Stats en haut */}
                    <StatsCartes
                        prestataire={prestataire}
                        statsDevis={statsDevis}
                    />

                    {/* Devis recus */}
                    <ListeDevisRecus
                        onUpdate={chargerDonnees}
                    />

                    {/* Action rapide : gerer selon le type */}
                    <div className="bg-gradient-to-r from-de-dark to-de-dark-muted text-ivoire rounded-xl p-6 flex items-center justify-between">
                        <div>
                            <h3 className="font-titre text-xl mb-1">
                                {prestataire?.type === 'traiteur'
                                    ? 'Gerer mon traiteur'
                                    : 'Gerer ma salle'}
                            </h3>

                            <p className="text-sm opacity-80">
                                Modifiez vos caracteristiques,
                                prix, equipements et photos.
                            </p>
                        </div>

                        <a
                            href={
                                prestataire?.type === 'traiteur'
                                    ? '/mon-traiteur'
                                    : '/ma-salle'
                            }
                            className="bg-white text-de-primary px-5 py-2 rounded-lg text-sm font-medium hover:bg-de-bg-muted transition-colors whitespace-nowrap"
                        >
                            {prestataire?.type === 'traiteur'
                                ? 'Editer mon traiteur →'
                                : 'Editer ma salle →'}
                        </a>
                    </div>

                    {/* Note future */}
                    <div className="p-6 bg-de-bg-muted rounded-xl text-center">
                        <p className="text-sm text-gris-texte">
                            Bientot : gestion des disponibilites,
                            mes formules, mes avis.
                        </p>
                    </div>

                </div>
            )}
        </div>
    );
}

export default DashboardPrestataire;