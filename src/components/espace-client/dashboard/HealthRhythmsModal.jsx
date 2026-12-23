import React from 'react';
import { Music, Store, X, ArrowUp, ArrowDown, Globe, Lock, Unlock, Trash2 } from 'lucide-react';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls';

/**
 * Modale de gestion des rythmes audio et des fichiers Storage du tableau de santé.
 * Reçoit `currentUid` explicitement afin d'éviter toute dépendance de portée globale.
 */
export default function HealthRhythmsModal({
  isOpen, onClose, currentUid, userData, associationData, stats,
  isAdmin, isMestreOrAdmin, activeRhythmTab, setActiveRhythmTab,
  selectedPackItems, toggleItemSelection, handleOpenCreatePack,
  moveRhythmItem, handlePublishRhythm, handleToggleLock, requestDeleteRhythm,
}) {
  if (!isOpen) return null;

  const rhythms = stats.latestRhythms || [];
  const filteredList = rhythms.filter((r) => r.type === activeRhythmTab);
  const canCreatePack = isAdmin && selectedPackItems.some((i) => i.type === 'rhythm' || i.type === 'section');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="text-lg font-bold text-[#4a2e1b] flex items-center gap-2">
            <Music className="w-5 h-5 text-purple-600" />
            Rythmes Audio
          </h3>
          <div className="flex items-center gap-3">
            {canCreatePack && (
              <button
                onClick={() => handleOpenCreatePack('rhythms')}
                className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
              >
                <Store className="w-4 h-4" />
                Créer Pack ({selectedPackItems.filter((i) => i.type === 'rhythm' || i.type === 'section').length})
              </button>
            )}
            <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex border-b border-gray-100 bg-gray-50 px-2">
          <button
            onClick={() => setActiveRhythmTab('rhythm')}
            className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${activeRhythmTab === 'rhythm' ? 'border-purple-600 text-purple-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Catalogue O Girador (Public) ({rhythms.filter((r) => r.type === 'rhythm').length})
          </button>
          <button
            onClick={() => setActiveRhythmTab('section')}
            className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${activeRhythmTab === 'section' ? 'border-purple-600 text-purple-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Catalogue {associationData?.name || associationData?.nom || 'Local'} (Privé) ({rhythms.filter((r) => r.type === 'section').length})
          </button>
          <button
            onClick={() => setActiveRhythmTab('storage')}
            className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${activeRhythmTab === 'storage' ? 'border-purple-600 text-purple-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Fichiers audio ({rhythms.filter((r) => r.type === 'storage').length})
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 bg-white">
          {filteredList.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Aucun rythme dans cette catégorie.</div>
          ) : (
            <div className="space-y-3">
              {filteredList.map((item, idx) => {
                const isSelected = selectedPackItems.some((i) => i.id === item.id);
                const isOwner = Boolean(currentUid && item.ownerId === currentUid);
                const canDeleteItem = userData?.isSystemAdmin || (
                  item.isPlatformGlobal ? false : (isOwner || isMestreOrAdmin || activeRhythmTab === 'storage')
                );
                const seqUrl = getEcosystemUrl('sequenciador', `/app?loadPreset=${item.id}`);

                return (
                  <div key={item.id || idx} className={`p-3 rounded-lg border flex items-center justify-between group transition-colors ${isSelected ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-100 hover:border-purple-200'}`}>
                    <div className="flex-1 mr-2 min-w-0 flex items-center gap-3">
                      {isAdmin && (item.type === 'rhythm' || item.type === 'section') && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleItemSelection(item)}
                          className="w-4 h-4 text-amber-600 rounded border-gray-300 focus:ring-amber-500 cursor-pointer"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          {(item.type === 'rhythm' || item.type === 'section') ? (
                            <a
                              href={seqUrl}
                              onClick={(e) => {
                                e.preventDefault();
                                launchCrossApp(seqUrl, { appKey: 'sequenciador', appLabel: 'le Sequenciador' });
                              }}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-gray-800 line-clamp-1 hover:text-purple-600 transition-colors cursor-pointer"
                              title="Ouvrir dans le Sequenciador"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <span className="font-medium text-gray-800 line-clamp-1">{item.label}</span>
                          )}
                          {item.audioUrl && (
                            <a
                              href={item.audioUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded hover:bg-purple-200 transition-colors flex items-center gap-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Écouter
                            </a>
                          )}
                        </div>
                        {item.date > 0 && <span className="text-xs text-gray-400 block mt-1">{new Date(item.date).toLocaleDateString()}</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {(activeRhythmTab === 'rhythm' || activeRhythmTab === 'section') && (!item.isExternal || isMestreOrAdmin) && (
                        <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity mr-2">
                          <button onClick={(e) => { e.stopPropagation(); moveRhythmItem(idx, -1, filteredList); }} disabled={idx === 0} className="p-0.5 text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed">
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); moveRhythmItem(idx, 1, filteredList); }} disabled={idx === filteredList.length - 1} className="p-0.5 text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed">
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {activeRhythmTab === 'rhythm' ? (
                        <div className="flex items-center justify-center p-2 rounded-lg text-blue-500 bg-blue-50" title={item.isPlatformGlobal ? 'Catalogue Global (Rythme officiel)' : `Publié dans le Terreiro (Par ${item.authorName || 'la communauté'})`}>
                          <Globe className="w-4 h-4" />
                        </div>
                      ) : activeRhythmTab === 'section' ? (
                        item.isPublic ? (
                          <div className="flex items-center justify-center p-2 rounded-lg text-green-600 bg-green-50" title="Déjà publié dans le Terreiro">
                            <Globe className="w-4 h-4" />
                          </div>
                        ) : (isMestreOrAdmin || isOwner) ? (
                          <button onClick={() => handlePublishRhythm(item)} className="flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors" title="Publier dans le Terreiro">
                            <Globe className="w-4 h-4" />
                          </button>
                        ) : (
                          <div className="flex items-center justify-center p-2 rounded-lg text-amber-600/70 bg-amber-50" title={`Morceau privé du groupe (par ${item.authorName || 'un membre'})`}>
                            <Lock className="w-4 h-4" />
                          </div>
                        )
                      ) : null}

                      {activeRhythmTab === 'section' && (
                        isMestreOrAdmin ? (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleToggleLock(item); }}
                            className={`flex items-center justify-center p-2 rounded-lg transition-colors ${item.isLocked ? 'text-amber-700 bg-amber-100 hover:bg-amber-200' : 'text-gray-400 hover:text-amber-700 hover:bg-amber-50'}`}
                            title={item.isLocked ? 'Morceau verrouillé par le Mestre (cliquer pour déverrouiller)' : 'Verrouiller le morceau (protéger contre modifications/écrasement)'}
                          >
                            {item.isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                          </button>
                        ) : item.isLocked ? (
                          <div className="flex items-center justify-center p-2 text-amber-700 bg-amber-50 rounded-lg" title="Morceau verrouillé par le Mestre">
                            <Lock className="w-4 h-4" />
                          </div>
                        ) : null
                      )}

                      {canDeleteItem && (
                        <button onClick={(e) => { e.stopPropagation(); requestDeleteRhythm(item); }} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-1 opacity-0 group-hover:opacity-100" title="Supprimer">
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
