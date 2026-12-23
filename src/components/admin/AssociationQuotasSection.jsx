import React from 'react';
import { Shield } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { QUOTA_APP_ITEMS, normalizeQuotaInputValue } from '../../utils/associationQuotasHelper';

export default function AssociationQuotasSection({ quotas = {}, onChangeQuota }) {
  const { t } = useLanguage();
  const defaultWord = t('admin.quotas.defaultLabel', 'Défaut');

  return (
    <div className="bg-white/80 p-4 rounded-lg border-2 border-[#8b4513]/20 space-y-4">
      <h3 className="text-xs font-bold text-[#4a2e1b] uppercase flex items-center gap-1.5">
        <Shield className="w-4 h-4 text-[#8b4513]" />
        {t('admin.quotas.title', 'Quotas Badges Administrateur')}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUOTA_APP_ITEMS.map((item) => {
          const rawVal = quotas?.[item.key];
          const displayVal = rawVal === null || rawVal === undefined ? '' : rawVal;
          return (
            <div key={item.key}>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                {t(item.labelKey, item.fallbackLabel)}
              </label>
              <input
                type="number"
                min="0"
                value={displayVal}
                onChange={(e) => onChangeQuota(item.key, normalizeQuotaInputValue(e.target.value))}
                placeholder={`${defaultWord} (${item.defaultQuota})`}
                className="w-full px-3 py-2 bg-[#fdf6e7] text-xs font-mono rounded border border-[#8b4513]"
              />
            </div>
          );
        })}
      </div>

      <p className="text-[10px] text-gray-500 italic">
        {t(
          'admin.quotas.helperText',
          "Laissez vide pour appliquer la valeur par défaut (Cantador : 10, Afinador : 5). Mettez 0 pour bloquer l'accès."
        )}
      </p>
    </div>
  );
}
