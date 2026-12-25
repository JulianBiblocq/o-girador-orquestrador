import React from 'react';
import { MapPin, UploadCloud, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';

/**
 * Bloc Adresse / Carte + Upload Logo extrait de ProfileView (Mode Cliquet).
 */
export default function ProfileAddressMapCard({
  address,
  onChange,
  logoPreview,
  onFileChange,
}) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" /> {t('cockpit.profile.addressLabel')}
          </label>
          <input
            type="text"
            name="address"
            value={address}
            onChange={onChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8b4513] focus:border-[#8b4513] outline-none transition-all"
            placeholder={t('cockpit.profile.addressPlaceholder')}
          />
        </div>

        {address && address.trim().length > 5 && (
          <div className="w-full h-48 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight="0"
              marginWidth="0"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              title={t('cockpit.profile.mapIframeTitle')}
            />
          </div>
        )}
      </div>

      <div className="space-y-4">
        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-gray-400" /> {t('cockpit.profile.logoLabel')}
        </label>

        <div className="relative h-48">
          <input type="file" accept="image/*" onChange={onFileChange} className="hidden" id="profile-logo-upload" />
          <label
            htmlFor="profile-logo-upload"
            className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors overflow-hidden bg-white"
          >
            {logoPreview ? (
              <div className="relative group w-full h-full flex items-center justify-center p-2">
                <img src={logoPreview} alt={t('cockpit.profile.logoAlt')} className="max-h-full max-w-full object-contain" />
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <UploadCloud className="text-white w-8 h-8 mb-2" />
                  <span className="text-white text-xs font-bold">{t('cockpit.profile.logoChange')}</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-gray-500 p-6 text-center">
                <UploadCloud className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <span className="text-sm font-bold mb-1">{t('cockpit.profile.logoUpload')}</span>
                <span className="text-xs text-gray-400">{t('cockpit.profile.logoHint')}</span>
              </div>
            )}
          </label>
        </div>
      </div>
    </div>
  );
}
