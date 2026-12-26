import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import UploadPhotos from '../components/prestataire/UploadPhotos';

// ============================================
// PAGE GESTION DE LA SALLE DU PRESTATAIRE (/ma-salle)
// CRUD complet : Create (si pas de salle), Update (si salle existe), Delete
// + Upload photos
// ============================================

function MaSalle() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [salle, setSalle] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [enregistrement, setEnregistrement] = useState(false);
    const [suppression, setSuppression] = useState(false);
    const [message, setMessage] = useState(null);

    // Etat du formulaire (tous les champs requis par le backend)
    const [formulaire, setFormulaire] = useState({
        // Champs prestataire
        nom_etablissement: '',
        description: '',
        ville_principale: 'Marrakech',
        adresse: '',
        annee_creation: '',
        // Champs salle
        quartier: '',
        latitude: '',
        longitude: '',
        capacite_min: '',
        capacite_max: '',
        prix_soiree: '',
        prix_journee: '',
        prix_weekend: '',
        nb_parking: '',
        traiteur_libre: true,
        services_inclus: [],
    });

    const servicesDisponibles = [
        { cle: 'climatisation', label: 'Climatisation' },
        { cle: 'sonorisation', label: 'Sonorisation incluse' },
        { cle: 'eclairage_pro', label: 'Eclairage professionnel' },
        { cle: 'piste_danse', label: 'Piste de danse' },
        { cle: 'jardin', label: 'Jardin / espace exterieur' },
        { cle: 'piscine', label: 'Piscine' },
        { cle: 'wifi', label: 'Wi-Fi haut debit' },
        { cle: 'tables_chaises', label: 'Tables et chaises' },
        { cle: 'nappes_couverts', label: 'Nappes et couverts' },
        { cle: 'menage_inclus', label: 'Menage post-evenement' },
    ];

    // ============================================
    // CHARGEMENT INITIAL
    // ============================================
    useEffect(() => {
        api.get('/salles/mes-salles')
            .then(response => {
                const salles = response.data.salles || [];
                if (salles.length > 0) {
                    const maSalle = salles[0];
                    setSalle(maSalle);
                    setFormulaire({
                        nom_etablissement: maSalle.prestataire?.nom_etablissement || '',
                        description: maSalle.prestataire?.description || '',
                        ville_principale: maSalle.prestataire?.ville_principale || 'Marrakech',
                        adresse: maSalle.prestataire?.adresse || '',
                        annee_creation: maSalle.prestataire?.annee_creation || '',
                        quartier: maSalle.quartier || '',
                        latitude: maSalle.latitude || '',
                        longitude: maSalle.longitude || '',
                        capacite_min: maSalle.capacite_min || '',
                        capacite_max: maSalle.capacite_max || '',
                        prix_soiree: maSalle.prix_soiree || '',
                        prix_journee: maSalle.prix_journee || '',
                        prix_weekend: maSalle.prix_weekend || '',
                        nb_parking: maSalle.nb_parking || '',
                        traiteur_libre: maSalle.traiteur_libre ?? true,
                        services_inclus: maSalle.services_inclus || [],
                    });
                }
                setChargement(false);
            })
            .catch(err => {
                console.error('Erreur chargement :', err);
                setChargement(false);
            });
    }, []);

    const changer = (champ, valeur) => {
        setFormulaire({ ...formulaire, [champ]: valeur });
    };

    const basculerService = (cle) => {
        const liste = formulaire.services_inclus.includes(cle)
            ? formulaire.services_inclus.filter(e => e !== cle)
            : [...formulaire.services_inclus, cle];
        setFormulaire({ ...formulaire, services_inclus: liste });
    };

    // ============================================
    // SOUMISSION (POST si pas de salle, PUT sinon)
    // ============================================
    const soumettre = async (e) => {
        e.preventDefault();
        setEnregistrement(true);
        setMessage(null);

        try {
            // Conversion des champs numériques
            const donnees = {
                ...formulaire,
                capacite_min: parseInt(formulaire.capacite_min),
                capacite_max: parseInt(formulaire.capacite_max),
                prix_soiree: formulaire.prix_soiree ? parseFloat(formulaire.prix_soiree) : null,
                prix_journee: formulaire.prix_journee ? parseFloat(formulaire.prix_journee) : null,
                prix_weekend: formulaire.prix_weekend ? parseFloat(formulaire.prix_weekend) : null,
                nb_parking: formulaire.nb_parking ? parseInt(formulaire.nb_parking) : 0,
                latitude: formulaire.latitude ? parseFloat(formulaire.latitude) : null,
                longitude: formulaire.longitude ? parseFloat(formulaire.longitude) : null,
                annee_creation: formulaire.annee_creation ? parseInt(formulaire.annee_creation) : null,
            };

            let response;
            if (salle) {
                response = await api.put(`/salles/${salle.id}`, donnees);
                setSalle(response.data.salle);
                setMessage({ type: 'succes', texte: 'Salle mise a jour avec succes.' });
            } else {
                response = await api.post('/salles', donnees);
                setSalle(response.data.salle);
                setMessage({
                    type: 'succes',
                    texte: 'Salle creee. Elle sera visible apres validation par un administrateur.',
                });
            }
        } catch (err) {
            console.error('Erreur enregistrement :', err);
            if (err.response?.data?.errors) {
                const premiere = Object.values(err.response.data.errors)[0][0];
                setMessage({ type: 'erreur', texte: premiere });
            } else {
                setMessage({
                    type: 'erreur',
                    texte: err.response?.data?.message || 'Erreur lors de l\'enregistrement.',
                });
            }
        }

        setEnregistrement(false);
    };

    // ============================================
    // SUPPRESSION
    // ============================================
    const supprimer = async () => {
        if (!confirm('Supprimer definitivement votre salle ? Cette action est irreversible.')) {
            return;
        }

        setSuppression(true);
        try {
            await api.delete(`/salles/${salle.id}`);
            alert('Salle supprimee. Vous allez etre redirige.');
            navigate('/');
        } catch (err) {
            console.error('Erreur suppression :', err);
            setMessage({
                type: 'erreur',
                texte: err.response?.data?.message || 'Erreur lors de la suppression.',
            });
            setSuppression(false);
        }
    };

    if (chargement) {
        return (
            <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                <p className="text-gris-texte">Chargement...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">

            <div className="mb-8">
                <h1 className="font-titre text-4xl text-charbon mb-2">
                    {salle ? 'Ma salle' : 'Creer ma salle'}
                </h1>
                <p className="text-gris-texte">
                    {salle
                        ? 'Modifiez les caractéristiques de votre salle. Les changements sont visibles immédiatement par les organisateurs.'
                        : 'Remplissez les caracteristiques de votre salle pour qu\'elle soit visible sur DarEvent.'}
                </p>
            </div>

            {message && (
                <div
                    className={`mb-6 p-4 rounded-lg text-sm ${
                        message.type === 'succes'
                            ? 'bg-[#F0FDF4] border border-[#BBF7D0] text-vert-succes'
                            : 'bg-red-50 border border-red-200 text-rouge-occupe'
                    }`}
                >
                    {message.texte}
                </div>
            )}

            <form onSubmit={soumettre} className="bg-white border border-gris-bordure rounded-xl p-8 space-y-8">

                {/* SECTION 1 : Identite de l'etablissement */}
                <div>
                    <h2 className="font-titre text-lg text-charbon mb-4">Identite de l'etablissement</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Nom de l'etablissement
                            </label>
                            <input
                                type="text"
                                value={formulaire.nom_etablissement}
                                onChange={(e) => changer('nom_etablissement', e.target.value)}
                                required
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="Domaine des Oliviers"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Description
                            </label>
                            <textarea
                                value={formulaire.description}
                                onChange={(e) => changer('description', e.target.value)}
                                required
                                rows={4}
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="Decrivez votre salle : ambiance, points forts, services proposes..."
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Annee de creation
                            </label>
                            <input
                                type="number"
                                value={formulaire.annee_creation}
                                onChange={(e) => changer('annee_creation', e.target.value)}
                                min="1900"
                                max="2026"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="2010"
                            />
                        </div>
                    </div>
                </div>

                {/* SECTION 2 : Localisation */}
                <div className="pt-6 border-t border-gris-bordure">
                    <h2 className="font-titre text-lg text-charbon mb-4">Localisation</h2>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                    Ville
                                </label>
                                <select
                                    value={formulaire.ville_principale}
                                    onChange={(e) => changer('ville_principale', e.target.value)}
                                    required
                                    className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                >
                                    <option value="Marrakech">Marrakech</option>
                                    <option value="Casablanca">Casablanca</option>
                                    <option value="Rabat">Rabat</option>
                                    <option value="Fes">Fes</option>
                                    <option value="Tanger">Tanger</option>
                                    <option value="Agadir">Agadir</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                    Quartier
                                </label>
                                <input
                                    type="text"
                                    value={formulaire.quartier}
                                    onChange={(e) => changer('quartier', e.target.value)}
                                    required
                                    className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                    placeholder="Palmeraie"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Adresse complete
                            </label>
                            <input
                                type="text"
                                value={formulaire.adresse}
                                onChange={(e) => changer('adresse', e.target.value)}
                                required
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="Route de Fes, km 5, Palmeraie"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                    Latitude (optionnel)
                                </label>
                                <input
                                    type="number"
                                    step="0.0001"
                                    value={formulaire.latitude}
                                    onChange={(e) => changer('latitude', e.target.value)}
                                    className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                    placeholder="31.6816"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                    Longitude (optionnel)
                                </label>
                                <input
                                    type="number"
                                    step="0.0001"
                                    value={formulaire.longitude}
                                    onChange={(e) => changer('longitude', e.target.value)}
                                    className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                    placeholder="-8.0198"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* SECTION 3 : Capacite */}
                <div className="pt-6 border-t border-gris-bordure">
                    <h2 className="font-titre text-lg text-charbon mb-4">Capacite et stationnement</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Capacite minimum
                            </label>
                            <input
                                type="number"
                                value={formulaire.capacite_min}
                                onChange={(e) => changer('capacite_min', e.target.value)}
                                required
                                min="20"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="80"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Capacite maximum
                            </label>
                            <input
                                type="number"
                                value={formulaire.capacite_max}
                                onChange={(e) => changer('capacite_max', e.target.value)}
                                required
                                min="20"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="300"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Places parking
                            </label>
                            <input
                                type="number"
                                value={formulaire.nb_parking}
                                onChange={(e) => changer('nb_parking', e.target.value)}
                                min="0"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="50"
                            />
                        </div>
                    </div>
                </div>

                {/* SECTION 4 : Tarifs */}
                <div className="pt-6 border-t border-gris-bordure">
                    <h2 className="font-titre text-lg text-charbon mb-4">Tarifs en MAD</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Prix soiree
                            </label>
                            <input
                                type="number"
                                value={formulaire.prix_soiree}
                                onChange={(e) => changer('prix_soiree', e.target.value)}
                                required
                                min="0"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="28000"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Prix journee
                            </label>
                            <input
                                type="number"
                                value={formulaire.prix_journee}
                                onChange={(e) => changer('prix_journee', e.target.value)}
                                min="0"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="18000"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gris-texte uppercase tracking-wide mb-2">
                                Prix week-end
                            </label>
                            <input
                                type="number"
                                value={formulaire.prix_weekend}
                                onChange={(e) => changer('prix_weekend', e.target.value)}
                                min="0"
                                className="w-full border border-gris-bordure rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-de-primary"
                                placeholder="50000"
                            />
                        </div>
                    </div>
                </div>

                {/* SECTION 5 : Services inclus */}
                <div className="pt-6 border-t border-gris-bordure">
                    <h2 className="font-titre text-lg text-charbon mb-4">Services inclus dans le prix</h2>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        {servicesDisponibles.map(s => (
                            <label key={s.cle} className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formulaire.services_inclus.includes(s.cle)}
                                    onChange={() => basculerService(s.cle)}
                                    className="w-4 h-4 rounded border-gris-bordure text-de-primary focus:ring-de-primary"
                                />
                                <span className="text-sm text-charbon">{s.label}</span>
                            </label>
                        ))}
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer pt-3 border-t border-gris-bordure">
                        <input
                            type="checkbox"
                            checked={formulaire.traiteur_libre}
                            onChange={(e) => changer('traiteur_libre', e.target.checked)}
                            className="w-4 h-4 rounded border-gris-bordure text-de-primary focus:ring-de-primary"
                        />
                        <span className="text-sm text-charbon">
                            <strong>Traiteur libre</strong> — le client peut choisir son propre traiteur
                        </span>
                    </label>
                </div>

                {/* Boutons d'action */}
                <div className="pt-6 border-t border-gris-bordure flex flex-wrap gap-3">
                    <button
                        type="submit"
                        disabled={enregistrement || suppression}
                        className="bg-de-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-de-primary-hover transition-colors disabled:opacity-50"
                    >
                        {enregistrement
                            ? 'Enregistrement...'
                            : salle ? 'Enregistrer les modifications' : 'Creer ma salle'}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/dashboard-prestataire')}
                        disabled={enregistrement || suppression}
                        className="border border-gris-bordure text-gris-texte px-6 py-3 rounded-lg text-sm hover:border-charbon hover:text-charbon transition-colors"
                    >
                        Retour au tableau de bord
                    </button>
                    {salle && (
                        <button
                            type="button"
                            onClick={supprimer}
                            disabled={enregistrement || suppression}
                            className="ml-auto border border-rouge-occupe text-rouge-occupe px-6 py-3 rounded-lg text-sm hover:bg-rouge-occupe hover:text-white transition-colors disabled:opacity-50"
                        >
                            {suppression ? 'Suppression...' : 'Supprimer la salle'}
                        </button>
                    )}
                </div>

            </form>

            {/* Section upload photos (visible uniquement si la salle existe) */}
            {salle && salle.prestataire_id && (
                <div className="mt-8">
                    <UploadPhotos prestataireId={salle.prestataire_id} />
                </div>
            )}

        </div>
    );
}

export default MaSalle;