import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import {
  PILOT_UNIVERSES,
  PILOT_GROUP_SIZES,
  PILOT_CONTACT_ROLES,
} from './pilotFormConstants';
import PilotAccessToolsRgpd from './PilotAccessToolsRgpd';

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 bg-white text-[#2c1d11] text-sm rounded-lg border-2 border-[#8b4513]/30 focus:outline-none focus:border-[#8b4513] focus:ring-2 focus:ring-[#8b4513]/20';
const LABEL_CLASS = 'block text-xs font-bold text-[#4a2e1b] mb-1.5';

/**
 * Champs du formulaire Accès Pilote Accompagné (sans logique réseau).
 */
export default function PilotAccessFormFields({
  form,
  loading,
  onFieldChange,
  onToggleTool,
}) {
  const { t } = useLanguage();

  const renderText = (id, field, labelKey, placeholderKey, type = 'text', required = true) => (
    <div>
      <label htmlFor={`pilot-${id}`} className={LABEL_CLASS}>
        {t(labelKey)}
      </label>
      <input
        id={`pilot-${id}`}
        type={type}
        required={required}
        disabled={loading}
        value={form[field]}
        onChange={(e) => onFieldChange(field, e.target.value)}
        placeholder={t(placeholderKey)}
        className={INPUT_CLASS}
      />
    </div>
  );

  const renderSelect = (id, field, labelKey, options, prefix) => (
    <div>
      <label htmlFor={`pilot-${id}`} className={LABEL_CLASS}>
        {t(labelKey)}
      </label>
      <select
        id={`pilot-${id}`}
        disabled={loading}
        value={form[field]}
        onChange={(e) => onFieldChange(field, e.target.value)}
        className={INPUT_CLASS}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {t(`${prefix}.${opt}`)}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="space-y-5 text-left">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="pilot-website">Website</label>
        <input
          id="pilot-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => onFieldChange('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderText('groupName', 'groupName', 'pilotForm.groupNameLabel', 'pilotForm.groupNamePlaceholder')}
        {renderSelect('universe', 'universe', 'pilotForm.universeLabel', PILOT_UNIVERSES, 'pilotForm.universes')}
        {renderText('cityCountry', 'cityCountry', 'pilotForm.cityCountryLabel', 'pilotForm.cityCountryPlaceholder')}
        {renderSelect('groupSize', 'groupSize', 'pilotForm.groupSizeLabel', PILOT_GROUP_SIZES, 'pilotForm.sizes')}
        {renderText('contactName', 'contactName', 'pilotForm.contactNameLabel', 'pilotForm.contactNamePlaceholder')}
        {renderSelect('contactRole', 'contactRole', 'pilotForm.contactRoleLabel', PILOT_CONTACT_ROLES, 'pilotForm.roles')}
        {renderText('email', 'email', 'pilotForm.emailLabel', 'pilotForm.emailPlaceholder', 'email')}
        {renderText('phone', 'phone', 'pilotForm.phoneLabel', 'pilotForm.phonePlaceholder', 'tel', false)}
      </div>

      <PilotAccessToolsRgpd
        form={form}
        loading={loading}
        labelClass={LABEL_CLASS}
        inputClass={INPUT_CLASS}
        onFieldChange={onFieldChange}
        onToggleTool={onToggleTool}
      />
    </div>
  );
}
