import React, { useState, useEffect } from 'react';
import api from '../../services/api';

function GaleriePhotos({ prestataireId }) {
    const [photos, setPhotos] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [photoActive, setPhotoActive] = useState(null);

    useEffect(() => {
        if (!prestataireId) { setChargement(false); return; }
        setChargement(true);
        api.get(`/prestataires/${prestataireId}/photos`)
            .then(response => {
                const liste = response.data.photos || response.data.data || response.data || [];
                setPhotos(Array.isArray(liste) ? liste : []);
                setChargement(false);
            })
            .catch(() => { setPhotos([]); setChargement(false); });
    }, [prestataireId]);

    useEffect(() => {
        if (!photoActive) return;
        const handleEchap = (e) => { if (e.key === 'Escape') setPhotoActive(null); };
        window.addEventListener('keydown', handleEchap);
        return () => window.removeEventListener('keydown', handleEchap);
    }, [photoActive]);

    if (chargement) return (
        <div className="h-96 rounded-xl bg-de-bg-muted flex items-center justify-center mb-10">
            <p className="text-sm text-gris-texte">Chargement des photos...</p>
        </div>
    );

    if (photos.length === 0) return (
        <div className="h-48 rounded-xl bg-de-bg-muted border border-gris-bordure flex items-center justify-center mb-10">
            <p className="text-sm text-gris-texte italic">Aucune photo disponible</p>
        </div>
    );

    const lightbox = photoActive && (
        <div onClick={() => setPhotoActive(null)} className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-6 cursor-zoom-out">
            <button onClick={() => setPhotoActive(null)} className="absolute top-6 right-6 text-white text-3xl hover:text-de-primary transition-colors">&times;</button>
            <img src={photoActive.url} alt={photoActive.alt || 'Photo'} className="max-w-full max-h-full object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
        </div>
    );

    if (photos.length >= 5) {
        const principale = photos[0];
        const quatre = photos.slice(1, 5);
        const reste = photos.length - 5;
        return (
            <>
                <div className="grid grid-cols-4 grid-rows-2 gap-3 mb-10 h-96">
                    <button onClick={() => setPhotoActive(principale)} className="col-span-2 row-span-2 rounded-xl overflow-hidden bg-de-bg-muted group focus:outline-none">
                        <img src={principale.url} alt={principale.alt || 'Photo'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    </button>
                    {quatre.map((photo, idx) => (
                        <button key={photo.id} onClick={() => setPhotoActive(photo)} className="relative rounded-xl overflow-hidden bg-de-bg-muted group focus:outline-none">
                            <img src={photo.url} alt={photo.alt || 'Photo'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                            {idx === 3 && reste > 0 && (
                                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                    <span className="text-white font-medium text-lg">+{reste} photos</span>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
                {lightbox}
            </>
        );
    }

    if (photos.length >= 2) {
        const colonnes = photos.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 md:grid-cols-3';
        return (
            <>
                <div className={`grid ${colonnes} gap-3 mb-10 h-80`}>
                    {photos.map(photo => (
                        <button key={photo.id} onClick={() => setPhotoActive(photo)} className="rounded-xl overflow-hidden bg-de-bg-muted group focus:outline-none">
                            <img src={photo.url} alt={photo.alt || 'Photo'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        </button>
                    ))}
                </div>
                {lightbox}
            </>
        );
    }

    return (
        <>
            <div className="mb-10 h-96">
                <button onClick={() => setPhotoActive(photos[0])} className="w-full h-full rounded-xl overflow-hidden bg-de-bg-muted group focus:outline-none">
                    <img src={photos[0].url} alt={photos[0].alt || 'Photo'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </button>
            </div>
            {lightbox}
        </>
    );
}

export default GaleriePhotos;