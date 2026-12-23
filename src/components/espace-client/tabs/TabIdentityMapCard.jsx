import React from 'react';
import { MapPin } from 'lucide-react';

/**
 * Carte interactive affichant le lieu de répétition de l'association.
 */
export default function TabIdentityMapCard({ adresseLocal }) {
  if (!adresseLocal) {
    return (
      <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-300 p-8 h-full flex flex-col items-center justify-center text-gray-400 text-center min-h-[300px]">
        <MapPin className="w-12 h-12 mb-3 opacity-50" />
        <p>Renseignez une adresse de répétition pour afficher la carte interactive.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-amber-900/10 shadow-sm overflow-hidden p-6 h-full flex flex-col">
      <h3 className="text-xl font-bold text-[#4a2e1b] mb-4 flex items-center gap-2">
        <MapPin className="w-6 h-6 text-amber-600" />
        Lieu de répétition
      </h3>
      <p className="text-gray-600 mb-4 font-medium">{adresseLocal}</p>
      <div className="w-full flex-1 min-h-[300px] rounded-xl overflow-hidden border border-gray-200">
        <iframe
          title="Lieu de répétition"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(adresseLocal)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
