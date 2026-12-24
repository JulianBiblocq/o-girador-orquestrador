import React, { useEffect, useState } from 'react';
import {
  ImageOff,
  Maximize2,
  Moon,
  Pause,
  Play,
  RefreshCw,
  Sun,
  Volume2,
  X,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { useAudioPreview } from '../../hooks/useAudioPreview.js';
import {
  getGuideLocalizedText,
  resolveMediaUrl,
} from '../../data/ecosystem/guides/index.js';

/**
 * Lecteur média unifié des fiches d'action :
 * vidéo HTML5 `.webm` avec repli hors-ligne, capture `.webp` avec lightbox `Échap`,
 * bascule thème sombre/clair et extrait audio optionnel branché sur `useAudioPreview`.
 */
export default function AppGuideMediaPlayer({ card }) {
  const { t, language } = useLanguage();
  const { currentId, isPlaying, audioProgress, audioError, togglePlay } = useAudioPreview();

  const media = card?.media;
  const hasThemeChoice = Boolean(media?.urlDark && media?.urlLight);
  const [mediaTheme, setMediaTheme] = useState(media?.preferredTheme || 'dark');
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const mediaUrl = resolveMediaUrl(media, mediaTheme);
  const altText = getGuideLocalizedText(media?.alt, language) || getGuideLocalizedText(card?.title, language);

  useEffect(() => {
    setHasError(false);
    setLightboxOpen(false);
  }, [card?.id, mediaUrl, retryCount]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const audioId = card?.audioSampleUrl ? `guide-audio-${card.id}` : null;
  const isCardPlaying = Boolean(audioId && currentId === audioId && isPlaying);
  const isCardActive = Boolean(audioId && currentId === audioId);

  const handleToggleAudio = () => {
    if (!card?.audioSampleUrl || !audioId) return;
    togglePlay({ id: audioId, audioUrl: card.audioSampleUrl });
  };

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl overflow-hidden bg-[#141211] border-2 border-[#4a2e1b] shadow-md">
        {hasThemeChoice && (
          <div className="absolute top-2.5 right-2.5 z-10 inline-flex items-center rounded-lg bg-[#18181b]/85 border border-amber-400/40 p-0.5 backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setMediaTheme('dark')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                mediaTheme === 'dark'
                  ? 'bg-amber-500 text-[#18181b]'
                  : 'text-amber-100 hover:text-white'
              }`}
            >
              <Moon className="w-3 h-3" />
              <span>{t('appGuide.themeDark')}</span>
            </button>
            <button
              type="button"
              onClick={() => setMediaTheme('light')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                mediaTheme === 'light'
                  ? 'bg-amber-500 text-[#18181b]'
                  : 'text-amber-100 hover:text-white'
              }`}
            >
              <Sun className="w-3 h-3" />
              <span>{t('appGuide.themeLight')}</span>
            </button>
          </div>
        )}

        {hasError || !mediaUrl ? (
          <div className="min-h-[220px] sm:min-h-[280px] p-6 flex flex-col items-center justify-center text-center gap-3 text-amber-100">
            <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center">
              <ImageOff className="w-6 h-6 text-amber-300" />
            </div>
            <p className="text-sm font-black font-cordel text-amber-50">
              {t('appGuide.mediaFallbackTitle')}
            </p>
            <p className="text-xs text-amber-200/80 max-w-md">{altText}</p>
            <p className="text-[11px] text-amber-200/65 max-w-md">
              {t('appGuide.mediaFallbackBody')}
            </p>
            {mediaUrl && (
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#18181b] font-bold text-xs cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t('appGuide.mediaRetry')}</span>
              </button>
            )}
          </div>
        ) : media?.kind === 'video' ? (
          <video
            key={`${mediaUrl}-${retryCount}`}
            src={mediaUrl}
            playsInline
            loop
            muted
            autoPlay
            controls
            preload="metadata"
            aria-label={altText}
            onError={() => setHasError(true)}
            className="w-full max-h-[420px] object-contain bg-[#111114] block"
          />
        ) : (
          <div className="relative group">
            <img
              key={`${mediaUrl}-${retryCount}`}
              src={mediaUrl}
              alt={altText}
              loading="lazy"
              onError={() => setHasError(true)}
              onClick={() => setLightboxOpen(true)}
              className="w-full max-h-[420px] object-contain bg-[#111114] block cursor-zoom-in"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={t('appGuide.zoomImage')}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b]/85 hover:bg-[#18181b] text-amber-100 border border-amber-400/40 text-xs font-bold cursor-pointer transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{t('appGuide.zoomImage')}</span>
            </button>
          </div>
        )}
      </div>

      {/* Extrait audio optionnel relié au contexte AudioPreview singleton */}
      {card?.audioSampleUrl && (
        <div className="rounded-xl bg-[#fdf6e7] border border-[#8b4513]/30 p-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleToggleAudio}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold cursor-pointer"
          >
            {isCardPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isCardPlaying ? t('appGuide.audioPause') : t('appGuide.audioPlay')}</span>
          </button>
          <div className="flex-1 min-w-[160px] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#4a2e1b]">
              <Volume2 className="w-3.5 h-3.5 text-[#8b4513]" />
              <span>{t('appGuide.audioSampleLabel')}</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#e6d6b5] overflow-hidden">
              <div
                className="h-full bg-[#8b4513] transition-all"
                style={{ width: `${isCardActive ? audioProgress : 0}%` }}
              />
            </div>
            {isCardActive && audioError && (
              <p className="text-[11px] font-bold text-red-700">{audioError}</p>
            )}
          </div>
        </div>
      )}

      {/* Lightbox plein écran pour les captures .webp */}
      {lightboxOpen && media?.kind !== 'video' && mediaUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={altText}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t('appGuide.closeLightbox')}
            className="fixed top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={mediaUrl}
            alt={altText}
            onClick={(event) => event.stopPropagation()}
            className="max-w-full max-h-[88vh] object-contain rounded-xl border-2 border-amber-400/50 shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
