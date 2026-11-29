import React, { useState, useEffect } from 'react';
import { Search, Edit3, Trash2, HardDrive, Crown } from 'lucide-react';
import { calculateSubscriptionStatus, getAccessRights } from '../../utils/subscriptionRights';
import { db } from '../../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import TenantUsageSummaryBadge from '../usage/TenantUsageSummaryBadge';
import TenantUsageDetailModal from '../usage/TenantUsageDetailModal';

const formatBytes = (bytes) => {
  if (bytes == null) return '0 Go';
  if (bytes === 0) return '0 Octets';
  const k = 1024;
  const sizes = ['Octets', 'Ko', 'Mo', 'Go', 'To'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

function ActiveMembersCount({ groupId, staticCount }) {
  const [count, setCount] = useState(null);
  useEffect(() => {
    let isMounted = true;
    if (!groupId) return;
    const fetchCount = async () => {
      try {
        const q = query(collection(db, 'users'), where('groupId', '==', groupId));
        const snap = await getDocs(q);
        if (isMounted) {
          let c = 0;
          snap.forEach(d => { if (d.data()?.statutActuel !== 'archived') c++; });
          setCount(c);
        }
      } catch (e) { }
    };
    fetchCount();
    return () => { isMounted = false; };
  }, [groupId]);
  return <>{count !== null ? count : (staticCount || 0)}</>;
}

export default function AssociationTable({ 
  associations, 
  searchTerm, 
  onSearchChange, 
  onEdit, 
  onDelete,
  onCreateMestre
}) {
  const [inspectingAssoc, setInspectingAssoc] = useState(null);
  const [syncedStatsByGroup, setSyncedStatsByGroup] = useState({});

  return (
    <div className="bg-white/90 xilo-border rounded-xl p-6 space-y-6 shadow-xl">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par nom, ville ou email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#fdf6e7] text-xs text-[#2c1d11] rounded border border-[#8b4513]"
          />
        </div>
        <div className="text-xs text-gray-500">
          Affichage de {associations.length} structure(s)
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#4a2e1b] text-[#fdf6e7] font-cordel uppercase text-[11px]">
              <th className="p-3">Structure / Bloco</th>
              <th className="p-3">Univers</th>
              <th className="p-3">Contact & Ville</th>
              <th className="p-3">Forfait</th>
              <th className="p-3">Expiration</th>
              <th className="p-3">Statut Soft Lock</th>
              <th className="p-3">Stockage</th>
              <th className="p-3">Santé & Usage</th>
              <th className="p-3 text-center">Accès Apps</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {associations.map((assoc) => {
              const statusInfo = calculateSubscriptionStatus(assoc.endDate, assoc.planType);
              const rights = getAccessRights(assoc);
              const unlockedIds = (assoc.unlockedPacks || []).map(id => id.replace('-monthly', '').replace('-annual', ''));
              const planOrder = ['decouverte', 'createur', 'gestion', 'integrale'];
              const activePlanId = [...planOrder].reverse().find(id => unlockedIds.includes(id)) || 'decouverte';
              const planLabels = { decouverte: 'Découverte', createur: 'Créateur', gestion: 'Gestion', integrale: 'Intégrale' };
              const planName = planLabels[activePlanId];

              return (
                <tr key={assoc.id} className="hover:bg-[#fdf6e7]/80 transition-colors">
                  <td className="p-3">
                    <div className="font-bold text-[#4a2e1b] text-sm font-cordel">{assoc.name || assoc.nom || 'Sans nom'}</div>
                    <div className="text-[10px] text-gray-500"><ActiveMembersCount groupId={assoc.id} staticCount={assoc.membersCount} /> membres actifs</div>
                  </td>

                  <td className="p-3">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#f4e8cf] text-[#8b4513] border border-[#d4b895]">
                      {assoc.universeId || 'N/A'}
                    </span>
                  </td>

                  <td className="p-3">
                    <div className="font-semibold text-gray-800">{assoc.contactName || 'Non spécifié'}</div>
                    <div className="text-[10px] text-[#8b4513] font-mono">{assoc.contactEmail}</div>
                    <div className="text-[10px] text-gray-500">{assoc.city || 'Non renseignée'}</div>
                  </td>

                  <td className="p-3">
                    <div className="font-bold text-[#8b4513] uppercase text-[11px] mb-0.5">
                      {planName}
                    </div>
                    <span className="font-semibold uppercase text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded border border-gray-300">
                      {assoc.planType || 'annuel'}
                    </span>
                  </td>

                  <td className="p-3 font-mono font-semibold">
                    {assoc.endDate || 'N/A'}
                  </td>

                  <td className="p-3">
                    <span className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold inline-block ${statusInfo.badgeClass}`}>
                      {statusInfo.label}
                    </span>
                    {rights.isReadOnlyManager && (
                      <span className="block text-[9px] text-red-700 font-bold mt-0.5">
                        🔒 Lecture seule Manager
                      </span>
                    )}
                  </td>

                  <td className="p-3">
                    {(() => {
                      const used = assoc.storage?.usedBytes || 0;
                      const quota = assoc.storage?.quotaBytes;
                      const usedStr = formatBytes(used);
                      const quotaStr = quota ? formatBytes(quota) : 'N/A';
                      const percent = quota ? Math.min((used / quota) * 100, 100) : 0;
                      let colorClass = 'bg-emerald-500';
                      if (percent > 80) colorClass = 'bg-orange-500';
                      if (percent > 95) colorClass = 'bg-red-500';
                      
                      return (
                        <div className="w-full min-w-[80px]">
                          <div className="text-[10px] font-bold text-gray-700 mb-1 flex justify-between">
                            <span>{usedStr}</span>
                            <span className="text-gray-400">/ {quotaStr}</span>
                          </div>
                          {quota && (
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div className={`h-1.5 rounded-full ${colorClass}`} style={{ width: `${percent}%` }}></div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </td>

                  <td className="p-3">
                    <TenantUsageSummaryBadge
                      association={{
                        ...assoc,
                        usageStats: syncedStatsByGroup[assoc.groupId || assoc.id] || assoc.usageStats
                      }}
                      onOpenDetail={(targetAssoc) => setInspectingAssoc(targetAssoc)}
                    />
                  </td>

                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-1 text-[10px] font-bold">
                      <span className={`px-1.5 py-0.5 rounded ${assoc.appAccess?.sequenceur ? 'bg-amber-700 text-white' : 'bg-gray-200 text-gray-400'}`}>SEQ {assoc.quotas?.sequenciador != null ? `(${assoc.quotas.sequenciador})` : ''}</span>
                      <span className={`px-1.5 py-0.5 rounded ${assoc.appAccess?.manager ? 'bg-amber-700 text-white' : 'bg-gray-200 text-gray-400'}`}>ORG {assoc.quotas?.orchestrador != null ? `(${assoc.quotas.orchestrador})` : ''}</span>
                      <span className={`px-1.5 py-0.5 rounded ${assoc.appAccess?.dancador ? 'bg-amber-700 text-white' : 'bg-gray-200 text-gray-400'}`}>DAN {assoc.quotas?.dansador != null ? `(${assoc.quotas.dansador})` : ''}</span>
                      <span className={`px-1.5 py-0.5 rounded ${assoc.appAccess?.vitrine !== false ? 'bg-amber-700 text-white' : 'bg-gray-200 text-gray-400'}`}>MOS</span>
                      <span className={`px-1.5 py-0.5 rounded ${assoc.appAccess?.afinador !== false ? 'bg-teal-700 text-white' : 'bg-gray-200 text-gray-400'}`}>AFI</span>
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onCreateMestre?.(assoc)}
                        title="👑 Créer accès Mestre officiel"
                        className="p-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded border border-amber-400/60 cursor-pointer flex items-center gap-1 font-bold text-[10px] transition-colors"
                      >
                        <Crown className="w-3.5 h-3.5 text-amber-700" />
                        <span className="hidden xl:inline">Mestre</span>
                      </button>
                      <button onClick={() => onEdit(assoc)} title="Éditer la structure" className="p-1.5 bg-[#f4e8cf] hover:bg-[#ebd8b3] text-[#4a2e1b] rounded border border-[#8b4513]/40 cursor-pointer">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => onDelete(assoc.id)} title="Supprimer la structure" className="p-1.5 bg-red-100 hover:bg-red-200 text-red-800 rounded border border-red-300 cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <TenantUsageDetailModal
        association={inspectingAssoc}
        isOpen={Boolean(inspectingAssoc)}
        onClose={() => setInspectingAssoc(null)}
        onStatsSynced={(gId, stats) =>
          setSyncedStatsByGroup((prev) => ({ ...prev, [gId]: stats }))
        }
      />
    </div>
  );
}
