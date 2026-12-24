import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { resolveCarnetText } from '../../data/ecosystem/carnet/carnetRegistry.js';

/**
 * Galerie de vignettes photographiques WebP d'une étape du Carnet d'Atelier,
 * avec lightbox plein écran (navigation clavier Échap / Flèches et clic sur le fond).
 */
export default function CarnetStepPhotoGallery({ photos, article, displayLocale }) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const list = Array.isArray(photos) ? photos : [];

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight' && list.length > 1) {
        setActiveIndex((idx) => (idx + 1) % list.length);
      } else if (event.key === 'ArrowLeft' && list.length > 1) {
        setActiveIndex((idx) => (idx - 1 + list.length) % list.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, list.length]);

  if (list.length === 0) return null;

  const activePhoto = activeIndex !== null ? list[activeIndex] : null;
  const activeAlt = activePhoto ? resolveCarnetText(activePhoto.alt, article, displayLocale) : '';

  return (
    <div className="pt-2">
      <div
        className={`grid gap-3 ${
          list.length === 1
            ? 'grid-cols-1 max-w-md'
            : list.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
        }`}
      >
        {list.map((photo, idx) => {
          const alt = resolveCarnetText(photo.alt, article, displayLocale);
          return (
            <button
              key={photo.url}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative rounded-xl overflow-hidden border-2 border-[#8b4513]/30 bg-[#1c1410] text-left cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <img
                src={photo.url}
                alt={alt}
                loading="lazy"
                className="w-full h-40 sm:h-44 object-cover transition-transform duration-200 group-hover:scale-105"
              />
              <span className="absolute top-2 right-2 p-1.5 rounded-lg bg-[#1c1410]/80 text-amber-100 border border-amber-400/40">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <span className="block px-2.5 py-2 text-[11px] text-[#fdf6e7]/90 bg-[#2c1d11] line-clamp-2 leading-snug">
                {alt}
              </span>
            </button>
          );
        })}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAlt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xs p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t('appGuide.closeLightbox')}
            className="fixed top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full flex items-center justify-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            {list.length > 1 && (
              <button
                type="button"
                onClick={() => setActiveIndex((idx) => (idx - 1 + list.length) % list.length)}
                aria-label={t('carnet.prevPhoto')}
                className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={activePhoto.url}
              alt={activeAlt}
              className="max-w-full max-h-[78vh] object-contain rounded-xl border-2 border-amber-400/50 shadow-2xl"
            />

            {list.length > 1 && (
              <button
                type="button"
                onClick={() => setActiveIndex((idx) => (idx + 1) % list.length)}
                aria-label={t('carnet.nextPhoto')}
                className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <p
            onClick={(event) => event.stopPropagation()}
            className="max-w-3xl text-center text-xs sm:text-sm text-amber-100 bg-[#1c1410]/90 px-4 py-2 rounded-xl border border-amber-400/35"
          >
            {list.length > 1 && <span className="font-mono font-bold mr-2">[{activeIndex + 1}/{list.length}]</span>}
            {activeAlt}
          </p>
        </div>
      )}
    </div>
  );
}
