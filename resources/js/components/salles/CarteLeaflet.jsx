import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl,
});

// ============================================
// MARQUEUR PERSONNALISÉ DAREVENT (#C81E51)
// ============================================
const iconePersonnalisee = new L.DivIcon({
    html: `
        <div style="
            background-color: #C81E51;
            width: 32px;
            height: 32px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 2px solid #FFFFFF;
            box-shadow: 0 3px 8px rgba(26,29,36,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
        ">
            <div style="
                background-color: #FFFFFF;
                width: 10px;
                height: 10px;
                border-radius: 50%;
            "></div>
        </div>
    `,
    className: 'icone-darevent',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

function CarteLeaflet({ salles = [], hauteur = 400 }) {
    const centreParDefaut = [31.6295, -7.9811];
    const zoomParDefaut = salles.length === 1 ? 14 : 11;

    const centre = salles.length === 1 && salles[0].latitude
        ? [parseFloat(salles[0].latitude), parseFloat(salles[0].longitude)]
        : centreParDefaut;

    return (
        <div
            className="rounded-lg overflow-hidden border border-de-border shadow-de-card bg-de-bg-muted"
            style={{ height: `${hauteur}px` }}
        >
            <MapContainer
                center={centre}
                zoom={zoomParDefaut}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {salles.filter(s => s.latitude && s.longitude).map(salle => (
                    <Marker
                        key={salle.id}
                        position={[parseFloat(salle.latitude), parseFloat(salle.longitude)]}
                        icon={iconePersonnalisee}
                    >
                        <Popup>
                            <div className="min-w-[200px]">
                                <p className="font-titre font-bold text-sm text-de-heading mb-1">
                                    {salle.prestataire?.nom_etablissement || 'Salle'}
                                </p>
                                <p className="text-xs text-de-text-muted mb-2">
                                    {salle.quartier} — {salle.prestataire?.ville_principale || 'Marrakech'}
                                </p>
                                <div className="flex items-center justify-between text-xs mb-3">
                                    <span className="text-de-text-muted">
                                        {salle.capacite_min}–{salle.capacite_max} pers.
                                    </span>
                                    <span className="font-titre font-bold text-de-primary">
                                        {parseInt(salle.prix_soiree).toLocaleString()} MAD
                                    </span>
                                </div>
                                <Link
                                    to={`/salles/${salle.id}`}
                                    className="block text-center bg-de-primary !text-white py-1.5 rounded-md text-xs font-titre font-semibold hover:bg-de-primary-hover transition-colors"
                                >
                                    Voir la salle
                                </Link>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}

export default CarteLeaflet;
