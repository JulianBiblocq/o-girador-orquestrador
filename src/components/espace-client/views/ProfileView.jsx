import React, { useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { ArrowLeft, Save, Building2, Shield, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { db, storage } from '../../../services/firebase';
import { useLanguage } from '../../../hooks/useLanguage';
import { notify } from '../../../utils/feedbackBus';
import ProfileIdentityFields from './ProfileIdentityFields';
import ProfileAddressMapCard from './ProfileAddressMapCard';

export default function ProfileView({ associationData, onBack }) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: associationData?.name || associationData?.nom || '',
    logoUrl: associationData?.logoUrl || associationData?.branding?.logoUrl || '',
    slogan: associationData?.slogan || associationData?.publicTheme?.publicCatchphrase || '',
    email: associationData?.email || associationData?.emailOfficiel || '',
    phone: associationData?.phone || associationData?.telephone || '',
    facebook: associationData?.facebook || associationData?.socialLinks?.facebook || associationData?.publicTheme?.socialLinks?.facebook || '',
    instagram: associationData?.instagram || associationData?.socialLinks?.instagram || associationData?.publicTheme?.socialLinks?.instagram || '',
    address: associationData?.address || associationData?.adresseLocal || '',
    customDomain: (associationData?.customDomains && associationData.customDomains.length > 0)
      ? associationData.customDomains[0]
      : (associationData?.customDomain || ''),
  });

  const [isPublicInTerreiro, setIsPublicInTerreiro] = useState(
    associationData?.isPublicInTerreiro !== undefined ? associationData.isPublicInTerreiro : true
  );
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(associationData?.logoUrl || associationData?.branding?.logoUrl || null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      notify(t('cockpit.profile.logoTooLarge'), 'warning');
      return;
    }
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!userData?.groupId) return;

    setLoading(true);
    setSuccess(false);
    let location = associationData?.location || null;

    if (formData.address && formData.address.trim() !== '') {
      const coordMatch = formData.address.match(/^([-+]?\d{1,2}(?:\.\d+)?)\s*,\s*([-+]?\d{1,3}(?:\.\d+)?)$/);
      if (coordMatch) {
        location = { lat: parseFloat(coordMatch[1]), lng: parseFloat(coordMatch[2]) };
      } else {
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(formData.address)}`);
          const data = await response.json();
          if (data && data.length > 0) {
            location = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
          }
        } catch (err) {
          console.error('Erreur de géocodage:', err);
        }
      }
    } else {
      location = null;
    }

    let finalLogoUrl = formData.logoUrl;
    if (logoFile) {
      try {
        const extension = logoFile.name.split('.').pop();
        const logoRef = ref(storage, `associations/${userData.groupId}/logo_profile.${extension}`);
        const snapshot = await uploadBytes(logoRef, logoFile);
        finalLogoUrl = await getDownloadURL(snapshot.ref);
      } catch (err) {
        console.error('Erreur upload logo:', err);
      }
    }

    try {
      await updateDoc(doc(db, 'associations', userData.groupId), {
        ...formData,
        nom: formData.name,
        emailOfficiel: formData.email,
        telephone: formData.phone,
        adresseLocal: formData.address,
        'publicTheme.publicCatchphrase': formData.slogan,
        'publicTheme.socialLinks.facebook': formData.facebook,
        'publicTheme.socialLinks.instagram': formData.instagram,
        'socialLinks.facebook': formData.facebook,
        'socialLinks.instagram': formData.instagram,
        'branding.logoUrl': finalLogoUrl,
        logoUrl: finalLogoUrl,
        isPublicInTerreiro,
        location,
        customDomain: formData.customDomain,
        customDomains: formData.customDomain ? [formData.customDomain] : [],
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du profil:', error);
      notify(t('cockpit.profile.saveError'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-bold text-sm transition-colors w-max bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg border border-gray-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('cockpit.profile.back')}
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-900 mb-2">{t('cockpit.profile.title')}</h2>
        <p className="text-gray-500">{t('cockpit.profile.subtitle')}</p>
      </div>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-100 bg-gray-50/50 p-6 flex items-center gap-3">
          <Building2 className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-bold text-gray-800">{t('cockpit.profile.identitySection')}</h3>
        </div>

        <div className="p-6 space-y-6">
          <ProfileIdentityFields formData={formData} onChange={handleChange} />
          <hr className="border-gray-100" />
          <ProfileAddressMapCard
            address={formData.address}
            onChange={handleChange}
            logoPreview={logoPreview}
            onFileChange={handleFileChange}
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-100 bg-gray-50/50 p-6 flex items-center gap-3">
          <Shield className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-bold text-gray-800">{t('cockpit.profile.privacySection')}</h3>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
            <div>
              <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-1">
                {isPublicInTerreiro ? <Eye className="w-4 h-4 text-green-600" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                {t('cockpit.profile.terreiroTitle')}
              </h4>
              <p className="text-sm text-gray-500 leading-relaxed">{t('cockpit.profile.terreiroBody')}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsPublicInTerreiro(!isPublicInTerreiro)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#8b4513] focus:ring-offset-2 ${
                isPublicInTerreiro ? 'bg-green-500' : 'bg-gray-200'
              }`}
              role="switch"
              aria-checked={isPublicInTerreiro}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isPublicInTerreiro ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
        {success && (
          <span className="text-green-600 font-bold text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {t('cockpit.profile.saved')}
          </span>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className={`flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-black text-sm uppercase tracking-wide transition-all shadow-md cursor-pointer ${
            loading ? 'bg-gray-300 text-gray-500 cursor-wait shadow-none' : 'bg-[#d2691e] hover:bg-[#b05819] hover:shadow-lg text-white'
          }`}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              {t('cockpit.profile.saving')}
            </>
          ) : (
            <>
              <Save className="w-4 h-4" /> {t('cockpit.profile.saveBtn')}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
