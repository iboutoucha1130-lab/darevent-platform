import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// ============================================
// CARTE DE SALLE — DAREVENT (style annuaire)
// ============================================

function CarteSalle({ salle }) {
    const [imgErreur, setImgErreur] = useState(false);

    const note = salle.prestataire?.note_moyenne
        ? parseFloat(salle.prestataire.note_moyenne).toFixed(1)
        : null;
    const ville = salle.prestataire?.ville_principale || 'Marrakech';

    const photoPrincipale = salle.prestataire?.photos?.[0];
    const urlPhoto = photoPrincipale?.url
        ? photoPrincipale.url
        : photoPrincipale?.chemin
        ? (photoPrincipale.chemin.startsWith('http') ? photoPrincipale.chemin : `/storage/${photoPrincipale.chemin}`)
        : null;

    return (
        <Link
            to={`/salles/${salle.id}`}
            className="group flex flex-col bg-white rounded-lg border border-de-border overflow-hidden shadow-de-card hover:shadow-de-card-hover hover:border-de-border-strong hover:-translate-y-0.5 transition-all duration-200"
        >
            {/* Visuel ratio 16/10 — photo réelle ou fallback propre #F5F6F8 */}
            <div className="aspect-[16/10] bg-de-bg-muted border-b border-de-border relative flex flex-col items-center justify-center text-de-text-muted overflow-hidden">
                {urlPhoto && !imgErreur ? (
                    <img
                        src={urlPhoto}
                        alt={photoPrincipale?.legende || salle.prestataire?.nom_etablissement || 'Salle de réception'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        onError={() => setImgErreur(true)}
                    />
                ) : (
                    <>
                        <svg className="w-10 h-10 text-[#9CA3AF] mb-1.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
                        </svg>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#9CA3AF]">
                            Salle de réception
                        </span>
                    </>
                )}

                {/* Badge ville */}
                <span className="absolute top-3 left-3 bg-white/95 border border-de-border text-de-heading text-[11px] font-titre font-semibold px-2.5 py-0.5 rounded-full shadow-sm">
                    {ville}
                </span>

                {/* Badge vérifié (sémantique vert métier) */}
                {salle.prestataire?.statut_verifie && (
                    <span className="absolute top-3 right-3 bg-[#F0FDF4] border border-[#BBF7D0] text-vert-succes text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        &#10003; Vérifié
                    </span>
                )}
            </div>

            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-titre font-bold text-base text-de-heading group-hover:text-de-primary transition-colors mb-1 line-clamp-1">
                    {salle.prestataire?.nom_etablissement}
                </h3>
                <p className="text-xs text-de-text-muted mb-3">
                    {salle.quartier ? `${salle.quartier} — ${ville}` : ville}
                </p>

                <div className="flex items-center justify-between text-sm mt-auto pt-3 border-t border-de-border">
                    <span className="text-xs font-medium text-de-text-muted bg-de-surface-alt px-2 py-1 rounded-md">
                        {salle.capacite_min}–{salle.capacite_max} pers.
                    </span>
                    <div className="text-right">
                        <span className="font-titre font-extrabold text-sm text-de-primary">
                            {parseInt(salle.prix_soiree).toLocaleString()} MAD
                        </span>
                    </div>
                </div>

                {note && (
                    <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1 font-semibold text-de-heading">
                            <span className="text-amber-500">&#9733;</span>
                            {note} / 5
                        </span>
                        <span className="font-titre font-semibold text-de-primary group-hover:underline">
                            Voir la fiche &rarr;
                        </span>
                    </div>
                )}
            </div>
        </Link>
    );
}

export default CarteSalle;
