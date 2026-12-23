import React from 'react';
import { ToggleRight, ToggleLeft } from 'lucide-react';
import {
  isAppEnabledForQuota,
  LEGACY_ORQ_QUOTA_KEY,
  resolveEffectiveAppQuotas,
} from '../../utils/associationQuotasHelper';

const APP_MATRIX_COLUMNS = [
  { accessKey: 'sequenceur', quotaKey: 'sequenciador', label: 'Sequenciador', logo: '/logos/sequenciador.png' },
  { accessKey: 'manager', quotaKey: LEGACY_ORQ_QUOTA_KEY, label: 'Organizador', logo: '/logos/organizador.png' },
  { accessKey: 'vitrine', quotaKey: null, label: 'Mostrador', logo: '/logos/mostrador.png' },
  { accessKey: 'cantador', quotaKey: 'cantador', label: 'Cantador', logo: '/logos/cantador.png' },
  { accessKey: 'afinador', quotaKey: 'afinador', label: 'Afinador', logo: '/logos/afinador.png' },
  { accessKey: 'dancador', quotaKey: 'dansador', label: 'Dançador', logo: '/logos/dancador.png' },
];

const UNIVERSE_COLUMNS = [
  { key: 'maracatu', label: 'Maracatu' },
  { key: 'batucada', label: 'Batucada' },
  { key: 'sambareggae', label: 'Samba-Reggae' },
  { key: 'samba', label: 'Samba' },
  { key: 'capoeira', label: 'Capoeira' },
];

export default function AccessMatrixTable({ associations, onToggleApp, onToggleUniverse }) {
  return (
    <div className="bg-white/90 xilo-border rounded-xl p-6 space-y-6 shadow-xl">
      <div className="space-y-1">
        <h2 className="text-xl font-bold font-cordel text-[#4a2e1b]">
          Matrice d'Accès Directe (Interrupteurs)
        </h2>
        <p className="text-xs text-gray-600">
          Activez ou désactivez les cartes d'applications et les univers culturels pour chaque structure en un clic.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#8b4513] text-[#fdf6e7] font-cordel uppercase text-[11px]">
              <th className="p-3">Structure</th>
              {APP_MATRIX_COLUMNS.map((col) => (
                <th key={col.accessKey} className="p-3 text-center bg-[#6e370f]">
                  <div className="flex items-center justify-center gap-1.5">
                    <img src={col.logo} alt={col.label} className="w-4 h-4 object-contain drop-shadow-sm" />
                    <span>{col.label}</span>
                  </div>
                </th>
              ))}
              {UNIVERSE_COLUMNS.map((u, idx) => (
                <th key={u.key} className={`p-3 text-center ${idx === 0 ? 'border-l-2 border-[#fdf6e7]' : ''}`}>
                  {u.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {associations.map((assoc) => {
              const effectiveQuotas = resolveEffectiveAppQuotas(assoc);
              return (
                <tr key={assoc.id} className="hover:bg-[#fdf6e7]/80 transition-colors">
                  <td className="p-3">
                    <div className="font-bold text-[#4a2e1b]">{assoc.name || assoc.nom || 'Sans nom'}</div>
                    <div className="text-[10px] text-gray-500">{assoc.city || 'Non renseignée'}</div>
                  </td>

                  {APP_MATRIX_COLUMNS.map((col) => {
                    const isEnabled = col.quotaKey
                      ? isAppEnabledForQuota(assoc, col.quotaKey)
                      : assoc.appAccess?.vitrine !== false;
                    const quotaVal = col.quotaKey ? effectiveQuotas[col.quotaKey] : null;
                    return (
                      <td key={col.accessKey} className="p-3 text-center bg-amber-50/50">
                        <div className="flex flex-col items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => onToggleApp(assoc, col.accessKey)}
                            className="cursor-pointer inline-block"
                          >
                            {isEnabled ? (
                              <ToggleRight className="w-7 h-7 text-green-700" />
                            ) : (
                              <ToggleLeft className="w-7 h-7 text-gray-400" />
                            )}
                          </button>
                          {col.quotaKey && (
                            <span
                              className={`text-[9px] font-bold ${
                                isEnabled && quotaVal > 0 ? 'text-gray-600' : 'text-gray-400'
                              }`}
                            >
                              ({quotaVal})
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}

                  {UNIVERSE_COLUMNS.map((u, idx) => (
                    <td key={u.key} className={`p-3 text-center ${idx === 0 ? 'border-l-2 border-gray-200' : ''}`}>
                      <button
                        type="button"
                        onClick={() => onToggleUniverse(assoc, u.key)}
                        className="cursor-pointer inline-block"
                      >
                        {assoc.universeAccess?.[u.key] ? (
                          <ToggleRight className="w-7 h-7 text-emerald-700" />
                        ) : (
                          <ToggleLeft className="w-7 h-7 text-gray-400" />
                        )}
                      </button>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
