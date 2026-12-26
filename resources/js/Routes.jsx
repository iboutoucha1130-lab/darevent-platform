import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Accueil from './pages/Accueil';
import RechercheSalles from './pages/RechercheSalles';
import PageFicheSalle from './pages/PageFicheSalle';
import RechercheTraiteurs from './pages/RechercheTraiteurs';
import PageFicheTraiteur from './pages/PageFicheTraiteur';
import PagePacks from './pages/PagePacks';
import PageConnexion from './pages/PageConnexion';
import PageInscription from './pages/PageInscription';
import DashboardCouple from './pages/DashboardCouple';
import DashboardPrestataire from './pages/DashboardPrestataire';
import MaSalle from './pages/MaSalle';
import MonTraiteur from './pages/MonTraiteur';
import PageAdmin from './pages/PageAdmin';
import PageDevis from './pages/PageDevis';
import PageFavoris from './pages/PageFavoris';

function AppRoutes() {
    return (
        <Routes>
            {/* Pages publiques */}
            <Route path="/" element={<Layout><Accueil /></Layout>} />
            <Route path="/salles" element={<Layout><RechercheSalles /></Layout>} />
            <Route path="/salles/:id" element={<Layout><PageFicheSalle /></Layout>} />
            <Route path="/traiteurs" element={<Layout><RechercheTraiteurs /></Layout>} />
            <Route path="/traiteurs/:id" element={<Layout><PageFicheTraiteur /></Layout>} />
            <Route path="/packs" element={<Layout><PagePacks /></Layout>} />

            {/* Auth */}
            <Route path="/connexion" element={<Layout><PageConnexion /></Layout>} />
            <Route path="/inscription" element={<Layout><PageInscription /></Layout>} />

            {/* Dashboards */}
            <Route path="/dashboard" element={<Layout><DashboardCouple /></Layout>} />
            <Route path="/devis" element={<Layout><PageDevis /></Layout>} />
            <Route path="/favoris" element={<Layout><PageFavoris /></Layout>} />
            <Route path="/dashboard-prestataire" element={<Layout><DashboardPrestataire /></Layout>} />
            <Route path="/ma-salle" element={<Layout><MaSalle /></Layout>} />
            <Route path="/mon-traiteur" element={<Layout><MonTraiteur /></Layout>} />
            <Route path="/admin" element={<Layout><PageAdmin /></Layout>} />
        </Routes>
    );
}

export default AppRoutes;