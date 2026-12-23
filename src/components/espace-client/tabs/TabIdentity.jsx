import React, { useState } from 'react';
import { db, storage } from '../../../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import TabIdentityPreviewCard from './TabIdentityPreviewCard';
import TabIdentityForm from './TabIdentityForm';
import TabIdentityMapCard from './TabIdentityMapCard';

/**
 * Onglet Identité de l'espace Mestre : synchronise le logo à la racine
 * (`logoUrl`) et dans `branding.logoUrl` sans écraser `branding.combinedLogoUrl`.
 */
export default function TabIdentity({ associationData, groupId }) {
  // Lecture depuis le thème public pour les réseaux, avec repli sur l'ancien format
  const publicTheme = associationData?.publicTheme || {};
  const rootSocials = associationData?.socialLinks || {};

  const [formData, setFormData] = useState({
    name: associationData?.name || associationData?.nom || '',
    slogan: publicTheme?.publicCatchphrase || associationData?.slogan || '',
    email: associationData?.email || associationData?.emailOfficiel || '',
    phone:
      associationData?.phone ||
      associationData?.telephone ||
      publicTheme?.publicContactPhone ||
      associationData?.publicContactPhone ||
      '',
    adresseLocal:
      associationData?.adresseLocal || associationData?.lieuxImportants?.[0]?.adresse || '',
    facebook: publicTheme?.socialLinks?.facebook || rootSocials?.facebook || '',
    instagram: publicTheme?.socialLinks?.instagram || rootSocials?.instagram || '',
    youtube: publicTheme?.socialLinks?.youtube || rootSocials?.youtube || '',
    website: publicTheme?.socialLinks?.website || rootSocials?.website || '',
    customDomain: associationData?.customDomain || '',
  });

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(
    associationData?.branding?.logoUrl || associationData?.logoUrl || null
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSuccess('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError("L'image est trop volumineuse (max 2Mo).");
        return;
      }
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
      setError('');
      setSuccess('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name) {
      setError("Le nom de l'association est obligatoire.");
      return;
    }

    setIsSubmitting(true);

    try {
      let logoUrl = associationData?.branding?.logoUrl || associationData?.logoUrl || null;

      if (logoFile) {
        const extension = logoFile.name.split('.').pop();
        const logoRef = ref(storage, `associations/${groupId}/logo.${extension}`);
        const snapshot = await uploadBytes(logoRef, logoFile);
        logoUrl = await getDownloadURL(snapshot.ref);
      }

      const groupRef = doc(db, 'associations', groupId);
      const lieux = [...(associationData?.lieuxImportants || [])];
      if (formData.adresseLocal) {
        if (lieux.length > 0) {
          lieux[0] = { ...lieux[0], adresse: formData.adresseLocal };
        } else {
          lieux.push({ adresse: formData.adresseLocal, googleMapsUrl: '' });
        }
      }

      const updatedPublicTheme = {
        ...publicTheme,
        publicContactPhone: formData.phone,
        publicCatchphrase: formData.slogan,
        socialLinks: {
          ...(publicTheme.socialLinks || {}),
          facebook: formData.facebook,
          instagram: formData.instagram,
          youtube: formData.youtube,
          website: formData.website,
        },
        customDomain: formData.customDomain,
      };

      const updatePayload = {
        name: formData.name,
        nom: formData.name,
        slogan: formData.slogan,
        email: formData.email,
        emailOfficiel: formData.email,
        phone: formData.phone,
        telephone: formData.phone,
        adresseLocal: formData.adresseLocal,
        lieuxImportants: lieux,
        publicTheme: updatedPublicTheme,
        socialLinks: updatedPublicTheme.socialLinks,
      };

      if (logoUrl) {
        // Double écriture cohérente : racine + branding.logoUrl (préserve branding.combinedLogoUrl)
        updatePayload.logoUrl = logoUrl;
        updatePayload['branding.logoUrl'] = logoUrl;
      }

      await updateDoc(groupRef, updatePayload);

      setSuccess('Vos informations ont été enregistrées avec succès !');
      setLogoFile(null);
    } catch (err) {
      console.error('Erreur lors de la mise à jour:', err);
      setError("Une erreur est survenue lors de l'enregistrement de vos données.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-8">
      <TabIdentityPreviewCard
        formData={formData}
        logoPreview={logoPreview}
        success={success}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <TabIdentityForm
          formData={formData}
          error={error}
          isSubmitting={isSubmitting}
          onInputChange={handleInputChange}
          onFileChange={handleFileChange}
          onSubmit={handleSubmit}
        />

        <div className="h-full">
          <TabIdentityMapCard adresseLocal={formData.adresseLocal} />
        </div>
      </div>
    </div>
  );
}
