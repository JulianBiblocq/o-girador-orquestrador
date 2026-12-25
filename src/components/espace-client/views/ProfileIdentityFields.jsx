import React from 'react';
import { Globe, Mail, Phone } from 'lucide-react';
import { Facebook, Instagram } from '../../ui/SocialIcons';
import { useLanguage } from '../../../hooks/useLanguage';

/**
 * Grille des champs d'identité et de contact extraite de ProfileView (Mode Cliquet).
 */
export default function ProfileIdentityFields({ formData, onChange }) {
  const { t } = useLanguage();
  const inputCls =
    'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8b4513] focus:border-[#8b4513] outline-none transition-all';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-700">{t('cockpit.profile.nameLabel')}</label>
        <input type="text" name="name" value={formData.name} onChange={onChange} className={inputCls} placeholder={t('cockpit.profile.namePlaceholder')} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-700">{t('cockpit.profile.sloganLabel')}</label>
        <input type="text" name="slogan" value={formData.slogan} onChange={onChange} className={inputCls} placeholder={t('cockpit.profile.sloganPlaceholder')} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-400" /> {t('cockpit.profile.emailLabel')}
        </label>
        <input type="email" name="email" value={formData.email} onChange={onChange} className={inputCls} placeholder="contact@association.com" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
          <Phone className="w-4 h-4 text-gray-400" /> {t('cockpit.profile.phoneLabel')}
        </label>
        <input type="tel" name="phone" value={formData.phone} onChange={onChange} className={inputCls} placeholder="06 12 34 56 78" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
          <Facebook className="w-4 h-4 text-gray-400" /> Facebook
        </label>
        <input type="text" name="facebook" value={formData.facebook} onChange={onChange} className={inputCls} placeholder={t('cockpit.profile.facebookPlaceholder')} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
          <Instagram className="w-4 h-4 text-gray-400" /> Instagram
        </label>
        <input type="text" name="instagram" value={formData.instagram} onChange={onChange} className={inputCls} placeholder={t('cockpit.profile.instagramPlaceholder')} />
      </div>

      <div className="space-y-2 md:col-span-2">
        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
          <Globe className="w-4 h-4 text-gray-400" /> {t('cockpit.profile.customDomainLabel')}
        </label>
        <input type="text" name="customDomain" value={formData.customDomain} onChange={onChange} className={inputCls} placeholder="ex: www.mon-groupe.fr" />
        <p className="text-xs text-gray-500 mt-1">{t('cockpit.profile.customDomainHint')}</p>
      </div>
    </div>
  );
}
