import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';

// ============================================
// COMPOSANT UPLOAD PHOTOS
// Drag & drop ou clic, upload multiple, prévisualisation, suppression
//
// Props :
// - prestataireId : ID du prestataire dont on gere les photos
// ============================================

function UploadPhotos({ prestataireId }) {
    const [photos, setPhotos] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [uploadEnCours, setUploadEnCours] = useState(false);
    const [erreur, setErreur] = useState(null);
    const [dragActif, setDragActif] = useState(false);

    const inputFichier = useRef(null);

    const chargerPhotos = () => {
        setChargement(true);
        api.get(`/prestataires/${prestataireId}/photos`)
            .then(response => {
                setPhotos(response.data.photos || []);
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement photos :', err);
                setChargement(false);
            });
    };

    useEffect(() => {
        if (prestataireId) chargerPhotos();
    }, [prestataireId]);

    // ============================================
    // UPLOAD DE FICHIERS
    // ============================================
    const uploaderFichiers = async (fichiers) => {
        if (!fichiers || fichiers.length === 0) return;

        setUploadEnCours(true);
        setErreur(null);

        for (const fichier of fichiers) {
            if (!fichier.type.startsWith('image/')) {
                setErreur(`Le fichier "${fichier.name}" n'est pas une image.`);
                continue;
            }

            if (fichier.size > 5 * 1024 * 1024) {
                setErreur(`"${fichier.name}" depasse 5 Mo.`);
                continue;
            }

            try {
                const formData = new FormData();
                formData.append('photo', fichier);
                formData.append('alt', fichier.name.replace(/\.[^/.]+$/, ''));

                await api.post(`/prestataires/${prestataireId}/photos`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } catch (err) {
                console.error('Erreur upload :', err);
                setErreur(err.response?.data?.message || `Erreur upload de "${fichier.name}".`);
            }
        }

        chargerPhotos();
        setUploadEnCours(false);
    };

    const onDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActif(true);
    };

    const onDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActif(false);
    };

    const onDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const onDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActif(false);

        const fichiers = Array.from(e.dataTransfer.files);
        uploaderFichiers(fichiers);
    };

    const onChangeInput = (e) => {
        const fichiers = Array.from(e.target.files);
        uploaderFichiers(fichiers);
        e.target.value = '';
    };

    const supprimerPhoto = async (photoId) => {
        if (!confirm('Supprimer cette photo ?')) return;

        try {
            await api.delete(`/photos/${photoId}`);
            chargerPhotos();
        } catch (err) {
            console.error('Erreur suppression :', err);
            alert(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    return (
        <div className="bg-white border border-gris-bordure rounded-xl p-8">

            <div className="mb-6">
                <h2 className="font-titre text-xl text-charbon mb-2">Photos de la salle</h2>
                <p className="text-sm text-gris-texte">
                    Les photos sont visibles par les organisateurs sur votre fiche. Format JPG ou PNG, max 5 Mo par image.
                </p>
            </div>

            {erreur && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-rouge-occupe">
                    {erreur}
                </div>
            )}

            {/* Zone drag & drop */}
            <div
                onDragEnter={onDragEnter}
                onDragLeave={onDragLeave}
                onDragOver={onDragOver}
                onDrop={onDrop}
                onClick={() => inputFichier.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                    dragActif
                        ? 'border-de-primary bg-de-primary bg-opacity-5'
                        : 'border-gris-bordure hover:border-de-primary hover:bg-de-bg-muted'
                }`}
            >
                <input
                    ref={inputFichier}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={onChangeInput}
                    className="hidden"
                />

                {uploadEnCours ? (
                    <p className="text-sm text-de-primary font-medium">Envoi en cours...</p>
                ) : (
                    <>
                        <div className="text-4xl mb-3 text-gris-texte">&#8593;</div>
                        <p className="text-sm font-medium text-charbon mb-1">
                            Glissez vos photos ici, ou cliquez pour selectionner
                        </p>
                        <p className="text-xs text-gris-texte">
                            JPG, PNG - 5 Mo maximum par fichier
                        </p>
                    </>
                )}
            </div>

            {/* Galerie des photos existantes */}
            {chargement ? (
                <p className="text-sm text-gris-texte text-center py-6 mt-6">Chargement...</p>
            ) : photos.length > 0 ? (
                <div className="mt-6">
                    <p className="text-xs text-gris-texte uppercase tracking-wide mb-3">
                        {photos.length} photo{photos.length > 1 ? 's' : ''}
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {photos.map(photo => (
                            <div
                                key={photo.id}
                                className="relative aspect-square rounded-lg overflow-hidden border border-gris-bordure group"
                            >
                                <img
                                    src={photo.url}
                                    alt={photo.alt || 'Photo de la salle'}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    onClick={() => supprimerPhoto(photo.id)}
                                    className="absolute top-2 right-2 bg-white bg-opacity-90 hover:bg-rouge-occupe hover:text-white text-rouge-occupe text-xs px-2 py-1 rounded transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    Supprimer
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <p className="text-sm text-gris-texte text-center py-6 mt-6">
                    Aucune photo pour l'instant. Ajoutez-en pour mettre en valeur votre salle.
                </p>
            )}

        </div>
    );
}

export default UploadPhotos;