import React, { useState } from 'react';
import { ArrowLeft, Plus, Activity, Edit3, ExternalLink, Link as LinkIcon, Check, Music, PlayCircle, Trash2 } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import DeleteConfirmModal from '../modals/DeleteConfirmModal';
import { deleteAudioResource } from '../../../services/audioDeletionService';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls';
import { buildDancadorCatalogPath, buildDancadorChoreoEditPath } from '../../../utils/dancadorDeepLinkUtils';
import { useDancadorViewData } from './hooks/useDancadorViewData';

export default function DancadorView({ userData, onBack }) {
  const { t } = useLanguage();
  const { items, setItems, audios, setAudios, loading } = useDancadorViewData(userData);
  const [copiedId, setCopiedId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenDancador = (path = '') => {
    launchCrossApp(getEcosystemUrl('dancador', path), { appKey: 'dancador', appLabel: 'Dançador' });
  };

  const handleShare = (id) => {
    const url = `${window.location.origin}/?import_id=${id}&type=choreography#espace-client`;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(() => {
        setCopiedId(id);
        showToast(t('cockpit.dancador.toastCopied'));
        setTimeout(() => setCopiedId(null), 2000);
      });
    }
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await deleteAudioResource(itemToDelete, {
        groupId: userData?.groupId,
        collection: itemToDelete.collection || 'choreographies',
      });
      if (itemToDelete.collection === 'audio_masters') {
        setAudios((prev) => prev.filter((a) => a.id !== itemToDelete.id));
        showToast(t('cockpit.dancador.toastAudioDeleted'));
      } else {
        setItems((prev) => prev.filter((i) => i.id !== itemToDelete.id));
        showToast(t('cockpit.dancador.toastChoreoDeleted'));
      }
      setItemToDelete(null);
    } catch (error) {
      console.error('Erreur suppression:', error);
      showToast(t('cockpit.dancador.toastError'));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-amber-800 hover:text-amber-600 font-bold text-sm transition-colors w-max bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('cockpit.dancador.back')}
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#fdf6e7] rounded-xl p-6 border border-amber-900/10 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-[#4a2e1b] font-cordel mb-1 flex items-center gap-2">
            <img src="/logos/dancador.png" alt="Dançador" className="w-8 h-8 rounded-lg" onError={(e) => { e.target.style.display = 'none'; }} />
            {t('cockpit.dancador.title')}
          </h2>
          <p className="text-[#8b4513] text-sm">{t('cockpit.dancador.subtitle')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={getEcosystemUrl('dancador', buildDancadorCatalogPath())}
            onClick={(e) => { e.preventDefault(); handleOpenDancador(buildDancadorCatalogPath()); }}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-[#8b4513] hover:bg-amber-50 font-bold text-sm rounded-lg border border-[#8b4513]/30 transition-colors cursor-pointer"
          >
            <span>{t('cockpit.dancador.viewCatalog')}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
          <a
            href={getEcosystemUrl('dancador')}
            onClick={(e) => { e.preventDefault(); handleOpenDancador(); }}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[#d2691e] hover:bg-[#b05819] text-white font-bold text-sm rounded-lg transition-colors shadow-md"
          >
            <Plus className="w-4 h-4" />
            {t('cockpit.dancador.createChoreo')}
            <ExternalLink className="w-3 h-3 opacity-70 ml-1" />
          </a>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2 uppercase tracking-wider text-sm">
          <Activity className="w-4 h-4 text-pink-600" />
          {t('cockpit.dancador.recentTitle')}
        </h3>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-28 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item.id} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow group">
                <div>
                  <h4 className="font-bold text-gray-800 line-clamp-1">{item.title || item.nom || t('cockpit.dancador.untitled')}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.style || t('cockpit.dancador.defaultStyle')}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenDancador(buildDancadorChoreoEditPath(item))}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:border-pink-400 hover:text-pink-600 hover:bg-pink-50 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {t('cockpit.dancador.edit')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(item.id)}
                    className="flex items-center justify-center w-8 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-[#d2691e] hover:border-[#d2691e] transition-colors cursor-pointer"
                    title={t('cockpit.dancador.shareChoreo')}
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-green-500" /> : <LinkIcon className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setItemToDelete({ ...item, collection: 'choreographies', type: 'choreo', label: item.title || item.nom })}
                    className="flex items-center justify-center w-8 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                    title={t('cockpit.dancador.deleteChoreo')}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <Activity className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-4">{t('cockpit.dancador.emptyChoreos')}</p>
            <a
              href={getEcosystemUrl('dancador')}
              onClick={(e) => { e.preventDefault(); handleOpenDancador(); }}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 hover:bg-pink-200 font-bold text-sm rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              {t('cockpit.dancador.createFirst')}
            </a>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2 uppercase tracking-wider text-sm">
          <Music className="w-4 h-4 text-blue-600" />
          {t('cockpit.dancador.audioMastersTitle')}
        </h3>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : audios.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {audios.map((audio) => (
              <div key={audio.id} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow group">
                <div>
                  <h4 className="font-bold text-gray-800 line-clamp-1">{audio.nom || t('cockpit.dancador.untitledAudio')}</h4>
                  <p className="text-xs text-gray-500 mt-1">{audio.bpm ? `${audio.bpm} BPM` : t('cockpit.dancador.unknownBpm')}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  {audio.audioUrl && (
                    <a
                      href={audio.audioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-xs font-bold text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      {t('cockpit.dancador.listen')}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleShare(audio.id)}
                    className="flex items-center justify-center w-8 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-blue-600 hover:border-blue-600 transition-colors cursor-pointer"
                    title={t('cockpit.dancador.shareAudio')}
                  >
                    {copiedId === audio.id ? <Check className="w-3.5 h-3.5 text-green-500" /> : <LinkIcon className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setItemToDelete({ ...audio, collection: 'audio_masters', type: 'storage', label: audio.nom })}
                    className="flex items-center justify-center w-8 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                    title={t('cockpit.dancador.deleteAudio')}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <Music className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-4">{t('cockpit.dancador.emptyAudios')}</p>
          </div>
        )}
      </div>

      <DeleteConfirmModal
        isOpen={Boolean(itemToDelete)}
        onClose={() => { if (!isDeleting) setItemToDelete(null); }}
        onConfirm={confirmDelete}
        itemName={itemToDelete?.label}
        itemType={itemToDelete?.type === 'storage' ? t('cockpit.dancador.typeAudio') : t('cockpit.dancador.typeChoreo')}
        isDeleting={isDeleting}
      />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-gray-800 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-gray-700">
            <Check className="w-5 h-5 text-green-400" />
            <p className="font-bold text-sm">{toastMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}
