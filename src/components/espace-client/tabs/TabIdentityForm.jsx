import React from 'react';
import { UploadCloud, Loader2, Image as ImageIcon, Save, MapPin, Share2 } from 'lucide-react';

/**
 * Formulaire d'édition de l'identité, du logo et des réseaux de l'association.
 */
export default function TabIdentityForm({
  formData,
  error,
  isSubmitting,
  onInputChange,
  onFileChange,
  onSubmit,
}) {
  return (
    <div className="bg-[#fdf6e7] p-8 rounded-2xl border border-amber-900/10 shadow-sm">
      <h3 className="text-xl font-bold text-[#4a2e1b] mb-6 flex items-center gap-2 border-b border-amber-900/10 pb-3">
        Modifier les informations
      </h3>

      <form onSubmit={onSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 text-sm font-medium">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Nom de l'association *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 transition-colors shadow-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Slogan</label>
            <input
              type="text"
              name="slogan"
              value={formData.slogan}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 transition-colors shadow-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">E-mail</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onInputChange}
                className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 transition-colors shadow-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Téléphone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={onInputChange}
                className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 transition-colors shadow-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-amber-900/10">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-500" /> Adresse de répétition
            </label>
            <textarea
              name="adresseLocal"
              value={formData.adresseLocal}
              onChange={onInputChange}
              placeholder="Ex: 12 rue de la Paix, 75000 Paris"
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 transition-colors resize-none h-16 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-gray-500" /> Logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={onFileChange}
              className="hidden"
              id="logo-upload"
            />
            <label
              htmlFor="logo-upload"
              className="cursor-pointer flex items-center gap-2 text-amber-700 hover:text-amber-900 font-medium text-sm transition-colors p-2 border-2 border-dashed border-amber-700/30 rounded-xl justify-center bg-white"
            >
              <UploadCloud className="w-4 h-4" /> Importer une nouvelle image
            </label>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-amber-900/10">
          <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
            <Share2 className="w-4 h-4 text-gray-500" /> Réseaux Sociaux
          </label>

          <div className="mb-4">
            <label className="block text-xs font-bold text-[#4a2e1b] uppercase tracking-wider mb-2">
              Domaine Personnalisé (Vitrine)
            </label>
            <input
              type="text"
              name="customDomain"
              placeholder="ex: www.mon-groupe.fr"
              value={formData.customDomain}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 text-sm shadow-sm"
            />
            <p className="text-xs text-amber-700 mt-1">
              Si renseigné, la carte du monde redirigera vers ce domaine public au lieu de Mostrador.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="url"
              name="facebook"
              placeholder="Facebook"
              value={formData.facebook}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 text-sm shadow-sm"
            />
            <input
              type="url"
              name="instagram"
              placeholder="Instagram"
              value={formData.instagram}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 text-sm shadow-sm"
            />
            <input
              type="url"
              name="youtube"
              placeholder="YouTube"
              value={formData.youtube}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 text-sm shadow-sm"
            />
            <input
              type="url"
              name="website"
              placeholder="Site Web / Autre"
              value={formData.website}
              onChange={onInputChange}
              className="w-full px-4 py-2 rounded-xl border-2 border-white focus:border-[#8b4513] focus:ring-0 text-sm shadow-sm"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-amber-900/10 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex items-center justify-center gap-2 px-6 py-3 bg-[#8b4513] text-white rounded-xl font-bold hover:bg-[#6e370f] transition-all shadow-md hover:shadow-lg w-full sm:w-auto ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Enregistrer
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
