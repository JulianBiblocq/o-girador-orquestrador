import React from 'react';
import { CheckCircle2, Image as ImageIcon, Globe } from 'lucide-react';
import { Facebook, Instagram, Youtube } from '../../ui/SocialIcons';

/**
 * Carte d'aperçu en direct de l'identité visuelle de l'association.
 */
export default function TabIdentityPreviewCard({ formData, logoPreview, success }) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-black text-[#4a2e1b] font-cordel">
        Aperçu de votre identité
      </h2>

      {success && (
        <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          {success}
        </div>
      )}

      <div className="bg-gradient-to-br from-[#8b4513] to-[#5c2e0b] rounded-2xl p-8 shadow-xl text-white relative overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>

        <div className="w-32 h-32 rounded-full border-4 border-white/20 shadow-xl overflow-hidden bg-white shrink-0">
          {logoPreview ? (
            <img
              src={logoPreview}
              alt="Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain p-2"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <ImageIcon className="w-12 h-12" />
            </div>
          )}
        </div>

        <div className="flex-1 text-center md:text-left relative z-10">
          <h2 className="text-4xl font-black font-cordel mb-2">
            {formData.name || "Nom de l'association"}
          </h2>
          {formData.slogan && (
            <p className="text-amber-200/90 text-lg font-medium italic mb-4">
              « {formData.slogan} »
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6">
            {formData.email && (
              <span className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium">
                {formData.email}
              </span>
            )}
            {formData.phone && (
              <span className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium">
                {formData.phone}
              </span>
            )}
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3 mt-4">
            {formData.facebook && (
              <a href={formData.facebook} target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            )}
            {formData.instagram && (
              <a href={formData.instagram} target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {formData.youtube && (
              <a href={formData.youtube} target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            )}
            {formData.website && (
              <a href={formData.website} target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
