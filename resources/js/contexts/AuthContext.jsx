import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

// ============================================
// AUTH CONTEXT
//
// Etat global de l'authentification. Permet a n'importe quel composant
// d'acceder au user connecte et aux fonctions login/logout via le hook useAuth().
//
// Au demarrage, on essaie de restaurer la session depuis localStorage.
// ============================================

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [chargement, setChargement] = useState(true);

    // ============================================
    // AU DEMARRAGE : RESTAURER LA SESSION
    // Si un token existe dans localStorage, on l'utilise pour recuperer le user.
    // ============================================
    useEffect(() => {
        const token = localStorage.getItem('marocwedding_token');
        if (token) {
            api.get('/me')
                .then(response => {
                    setUser(response.data.user || response.data);
                    setChargement(false);
                })
                .catch(() => {
                    // Token invalide, on nettoie
                    localStorage.removeItem('marocwedding_token');
                    localStorage.removeItem('marocwedding_user');
                    setChargement(false);
                });
        } else {
            setChargement(false);
        }
    }, []);

    // ============================================
    // CONNEXION
    // ============================================
    const connecter = async (email, motDePasse) => {
        const response = await api.post('/login', {
            email,
            password: motDePasse,
        });

        const { user: userData, token } = response.data;

        localStorage.setItem('marocwedding_token', token);
        localStorage.setItem('marocwedding_user', JSON.stringify(userData));
        setUser(userData);

        return userData;
    };

    // ============================================
    // INSCRIPTION
    // ============================================
    const inscrire = async (donnees) => {
        const response = await api.post('/register', donnees);
        const { user: userData, token } = response.data;

        localStorage.setItem('marocwedding_token', token);
        localStorage.setItem('marocwedding_user', JSON.stringify(userData));
        setUser(userData);

        return userData;
    };

    // ============================================
    // DECONNEXION
    // ============================================
    const deconnecter = async () => {
        try {
            await api.post('/logout');
        } catch (err) {
            // Meme si l'appel API echoue, on nettoie quand meme cote client
            console.error('Erreur deconnexion :', err);
        }
        localStorage.removeItem('marocwedding_token');
        localStorage.removeItem('marocwedding_user');
        setUser(null);
    };

    const valeur = {
        user,
        chargement,
        estConnecte: !!user,
        estCouple: user?.role === 'couple',
        estPrestataire: user?.role === 'prestataire',
        estAdmin: user?.role === 'admin',
        connecter,
        inscrire,
        deconnecter,
    };

    return (
        <AuthContext.Provider value={valeur}>
            {children}
        </AuthContext.Provider>
    );
}

// ============================================
// HOOK PRATIQUE : useAuth()
// Permet d'acceder au context depuis n'importe quel composant.
// Utilisation : const { user, connecter, deconnecter } = useAuth();
// ============================================
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth doit etre utilise dans un AuthProvider');
    }
    return context;
}