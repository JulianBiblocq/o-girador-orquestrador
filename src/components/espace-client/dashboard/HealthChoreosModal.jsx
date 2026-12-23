import React from 'react';
import { Activity, Store, X, Globe, Lock, Trash2 } from 'lucide-react';

/**
 * Modale de gestion des chorégraphies et danses du tableau de santé.
 * Reçoit `currentUid` explicitement afin d'éviter toute erreur de portée.
 */
export default function HealthChoreosModal({
  isOpen,
  onClose,
  currentUid,
  userData,
  associationData,
  stats,
  isAdmin,
  isMestreOrAdmin,
  activeChoreoTab,
  setActiveChoreoTab,
  selectedPackItems,
  toggleItemSelection,
  handleOpenCreatePack,
  handlePublishChoreo,
  requestDeleteChoreo,
}) {
  if (!isOpen) return null;

  const choreos = stats.latestChoreos || [];
  const filteredList = choreos.filter((r) => r.type === activeChoreoTab);
  const canCreatePack = isAdmin && selectedPackItems.some((i) => i.type === 'choreo');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-pink-50">
          <h3 className="text-lg font-bold text-pink-900 flex items-center gap-2">
            <Activity className="w-6 h-6 text-pink-600" />
            Chorégraphies & Danse
          </h3>
          <div className="flex items-center gap-3">
            {canCreatePack && (
              <button
                onClick={() => handleOpenCreatePack('choreos')}
                className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
              >
                <Store className="w-4 h-4" />
                Créer Pack ({selectedPackItems.filter((i) => i.type === 'choreo').length})
              </button>
            )}
            <button onClick={onClose} className="p-1 text-pink-400 hover:text-pink-700 hover:bg-pink-100 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex border-b bg-gray-50">
          <button
            onClick={() => setActiveChoreoTab('choreo')}
            className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${activeChoreoTab === 'choreo' ? 'border-pink-600 text-pink-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Catalogue O Girador (Public) ({choreos.filter((r) => r.type === 'choreo').length})
          </button>
          <button
            onClick={() => setActiveChoreoTab('section')}
            className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${activeChoreoTab === 'section' ? 'border-pink-600 text-pink-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Catalogue {associationData?.name || associationData?.nom || 'Local'} (Privé) ({choreos.filter((r) => r.type === 'section').length})
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 bg-white">
          {filteredList.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Aucune donnée dans cette catégorie.</div>
          ) : (
            <div className="space-y-3">
              {filteredList.map((item, idx) => {
                const isSelected = selectedPackItems.some((i) => i.id === item.id);
                const isOwner = Boolean(currentUid && item.ownerId === currentUid);
                const canDeleteItem = userData?.isSystemAdmin || (
                  item.isGlobal && !isMestreOrAdmin ? false : (isOwner || isMestreOrAdmin)
                );
                const dateLabel = item.date && typeof item.date !== 'number'
                  ? new Date(item.date.seconds * 1000).toLocaleDateString('fr-FR')
                  : (item.date ? new Date(item.date).toLocaleDateString('fr-FR') : 'Date inconnue');

                return (
                  <div key={item.id || idx} className={`p-3 rounded-lg border flex items-center justify-between group transition-colors ${isSelected ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-100 hover:border-pink-200'}`}>
                    <div className="flex-1 mr-2 min-w-0 flex items-center gap-3">
                      {isAdmin && (item.type === 'choreo' || item.type === 'section') && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleItemSelection(item)}
                          className="w-4 h-4 text-amber-600 rounded border-gray-300 focus:ring-amber-500 cursor-pointer"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-gray-800 truncate">{item.label}</h4>
                          {item.audioUrl && (
                            <a
                              href={item.audioUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-bold bg-pink-100 text-pink-700 px-2 py-0.5 rounded hover:bg-pink-200 transition-colors flex items-center gap-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Écouter
                            </a>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{dateLabel}</span>
                          {item.isGlobal && (
                            <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                              Par {item.authorName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center">
                      {activeChoreoTab === 'choreo' ? (
                        <div className="flex items-center justify-center p-2 rounded-lg text-pink-600 bg-pink-50" title={item.isGlobal ? 'Chorégraphie publique partagée' : 'Publié dans le Terreiro'}>
                          <Globe className="w-4 h-4" />
                        </div>
                      ) : activeChoreoTab === 'section' ? (
                        item.isPublic ? (
                          <div className="flex items-center justify-center p-2 rounded-lg text-pink-600 bg-pink-50" title="Déjà publié">
                            <Globe className="w-4 h-4" />
                          </div>
                        ) : (isMestreOrAdmin || isOwner) ? (
                          <button onClick={() => handlePublishChoreo(item)} className="flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-pink-600 hover:bg-pink-50 transition-colors" title="Publier dans le Terreiro">
                            <Globe className="w-4 h-4" />
                          </button>
                        ) : (
                          <div className="flex items-center justify-center p-2 rounded-lg text-pink-600/70 bg-pink-50" title={`Chorégraphie privée (par ${item.authorName || 'un membre'})`}>
                            <Lock className="w-4 h-4" />
                          </div>
                        )
                      ) : null}

                      {canDeleteItem && (
                        <button onClick={(e) => { e.stopPropagation(); requestDeleteChoreo(item); }} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-1 opacity-0 group-hover:opacity-100" title="Supprimer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
