import React from 'react';
import { ToggleRight, ToggleLeft } from 'lucide-react';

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
              <th className="p-3 text-center bg-[#6e370f]">
                <div className="flex items-center justify-center gap-1.5">
                  <img src="/logos/sequenciador.png" alt="Sequenciador" className="w-4 h-4 object-contain drop-shadow-sm" />
                  <span>Sequenciador</span>
                </div>
              </th>
              <th className="p-3 text-center bg-[#6e370f]">
                <div className="flex items-center justify-center gap-1.5">
                  <img src="/logos/organizador.png" alt="Organizador" className="w-4 h-4 object-contain drop-shadow-sm" />
                  <span>Organizador</span>
                </div>
              </th>
              <th className="p-3 text-center bg-[#6e370f]">
                <div className="flex items-center justify-center gap-1.5">
                  <img src="/logos/mostrador.png" alt="Mostrador" className="w-4 h-4 object-contain drop-shadow-sm" />
                  <span>Mostrador</span>
                </div>
              </th>
              <th className="p-3 text-center bg-[#6e370f]">
                <div className="flex items-center justify-center gap-1.5">
                  <img src="/logos/afinador.png" alt="Afinador" className="w-4 h-4 object-contain drop-shadow-sm" />
                  <span>Afinador</span>
                </div>
              </th>
              <th className="p-3 text-center bg-[#6e370f]">
                <div className="flex items-center justify-center gap-1.5">
                  <img src="/logos/dancador.png" alt="Dançador" className="w-4 h-4 object-contain drop-shadow-sm" />
                  <span>Dançador</span>
                </div>
              </th>
              {UNIVERSE_COLUMNS.map((u, idx) => (
                <th key={u.key} className={`p-3 text-center ${idx === 0 ? 'border-l-2 border-[#fdf6e7]' : ''}`}>{u.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {associations.map((assoc) => (
              <tr key={assoc.id} className="hover:bg-[#fdf6e7]/80 transition-colors">
                <td className="p-3">
                  <div className="font-bold text-[#4a2e1b]">{assoc.name || assoc.nom || 'Sans nom'}</div>
                  <div className="text-[10px] text-gray-500">{assoc.city || 'Non renseignée'}</div>
                </td>

                <td className="p-3 text-center bg-amber-50/50">
                  <div className="flex flex-col items-center gap-0.5">
                    <button onClick={() => onToggleApp(assoc, 'sequenceur')} className="cursor-pointer inline-block">
                      {assoc.appAccess?.sequenceur ? <ToggleRight className="w-7 h-7 text-green-700" /> : <ToggleLeft className="w-7 h-7 text-gray-400" />}
                    </button>
                    {assoc.appAccess?.sequenceur && (
                      <span className="text-[9px] font-bold text-gray-500">
                        {assoc.quotas?.sequenciador != null ? `(${assoc.quotas.sequenciador})` : '(∞)'}
                      </span>
                    )}
                  </div>
                </td>

                <td className="p-3 text-center bg-amber-50/50">
                  <div className="flex flex-col items-center gap-0.5">
                    <button onClick={() => onToggleApp(assoc, 'manager')} className="cursor-pointer inline-block">
                      {assoc.appAccess?.manager ? <ToggleRight className="w-7 h-7 text-green-700" /> : <ToggleLeft className="w-7 h-7 text-gray-400" />}
                    </button>
                    {assoc.appAccess?.manager && (
                      <span className="text-[9px] font-bold text-gray-500">
                        {assoc.quotas?.orchestrador != null ? `(${assoc.quotas.orchestrador})` : '(∞)'}
                      </span>
                    )}
                  </div>
                </td>

                <td className="p-3 text-center bg-amber-50/50">
                  <button onClick={() => onToggleApp(assoc, 'vitrine')} className="cursor-pointer inline-block">
                    {assoc.appAccess?.vitrine !== false ? <ToggleRight className="w-7 h-7 text-green-700" /> : <ToggleLeft className="w-7 h-7 text-gray-400" />}
                  </button>
                </td>

                <td className="p-3 text-center bg-amber-50/50">
                  <button onClick={() => onToggleApp(assoc, 'afinador')} className="cursor-pointer inline-block">
                    {assoc.appAccess?.afinador !== false ? <ToggleRight className="w-7 h-7 text-green-700" /> : <ToggleLeft className="w-7 h-7 text-gray-400" />}
                  </button>
                </td>

                <td className="p-3 text-center bg-amber-50/50">
                  <div className="flex flex-col items-center gap-0.5">
                    <button onClick={() => onToggleApp(assoc, 'dancador')} className="cursor-pointer inline-block">
                      {assoc.appAccess?.dancador ? <ToggleRight className="w-7 h-7 text-green-700" /> : <ToggleLeft className="w-7 h-7 text-gray-400" />}
                    </button>
                    {assoc.appAccess?.dancador && (
                      <span className="text-[9px] font-bold text-gray-500">
                        {assoc.quotas?.dansador != null ? `(${assoc.quotas.dansador})` : '(∞)'}
                      </span>
                    )}
                  </div>
                </td>

                {UNIVERSE_COLUMNS.map((u, idx) => (
                  <td key={u.key} className={`p-3 text-center ${idx === 0 ? 'border-l-2 border-gray-200' : ''}`}>
                    <button onClick={() => onToggleUniverse(assoc, u.key)} className="cursor-pointer inline-block">
                      {assoc.universeAccess?.[u.key] ? <ToggleRight className="w-7 h-7 text-emerald-700" /> : <ToggleLeft className="w-7 h-7 text-gray-400" />}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
