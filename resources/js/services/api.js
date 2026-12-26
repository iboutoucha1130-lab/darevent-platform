import axios from 'axios';

// ============================================
// CONFIGURATION AXIOS GLOBALE
//
// Cette instance est utilisee partout dans l'app pour parler a l'API Laravel.
// Au demarrage, on lit le token Sanctum depuis localStorage et on l'attache
// a TOUTES les requetes via le header Authorization.
// ============================================

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// ============================================
// INTERCEPTEUR DE REQUETES
// Avant chaque appel HTTP, on attache automatiquement le token s'il existe
// ============================================
api.interceptors.request.use(config => {
    const token = localStorage.getItem('marocwedding_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ============================================
// INTERCEPTEUR DE REPONSES
// Si une reponse renvoie 401 (Non autorise), c'est que le token a expire :
// on nettoie localStorage et on redirige vers la page de connexion.
// ============================================
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('marocwedding_token');
            localStorage.removeItem('marocwedding_user');
            // Si on n'est pas deja sur /connexion, rediriger
            if (!window.location.pathname.includes('/connexion')) {
                window.location.href = '/connexion';
            }
        }
        return Promise.reject(error);
    }
);

export default api;