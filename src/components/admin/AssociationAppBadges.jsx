import React from 'react';
import {
  isAppEnabledForQuota,
  LEGACY_ORQ_QUOTA_KEY,
  resolveEffectiveAppQuotas,
} from '../../utils/associationQuotasHelper';

const APP_BADGE_ITEMS = [
  { code: 'SEQ', quotaKey: 'sequenciador', activeCls: 'bg-amber-700 text-white' },
  { code: 'ORG', quotaKey: LEGACY_ORQ_QUOTA_KEY, activeCls: 'bg-amber-700 text-white' },
  { code: 'DAN', quotaKey: 'dansador', activeCls: 'bg-amber-700 text-white' },
  { code: 'MOS', quotaKey: null, activeCls: 'bg-amber-700 text-white' },
  { code: 'CAN', quotaKey: 'cantador', activeCls: 'bg-amber-700 text-white' },
  { code: 'AFI', quotaKey: 'afinador', activeCls: 'bg-teal-700 text-white' },
];

export default function AssociationAppBadges({ assoc }) {
  const effectiveQuotas = resolveEffectiveAppQuotas(assoc);
  return (
    <div className="flex items-center justify-center gap-1 text-[10px] font-bold">
      {APP_BADGE_ITEMS.map((item) => {
        const isEnabled = item.quotaKey
          ? isAppEnabledForQuota(assoc, item.quotaKey)
          : assoc.appAccess?.vitrine !== false;
        const label = item.quotaKey ? `${item.code} (${effectiveQuotas[item.quotaKey]})` : item.code;
        return (
          <span
            key={item.code}
            className={`px-1.5 py-0.5 rounded ${isEnabled ? item.activeCls : 'bg-gray-200 text-gray-400'}`}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
