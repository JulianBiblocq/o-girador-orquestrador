import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Compass, Eye, Filter } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import {
  ECOSYSTEM_BRIDGES,
  ECOSYSTEM_BRIDGES_BY_ANCHOR,
  ECOSYSTEM_NODES,
  bridgeConnectsApp,
  getBridgesForApp,
} from '../../data/ecosystem/index.js';
import EcosystemFilRouge from './EcosystemFilRouge.jsx';
import EcosystemBridgeCard from './EcosystemBridgeCard.jsx';

/**
 * 8e panneau dédié aux interconnexions de l'écosystème O Girador (`/ecosysteme`).
 * Gère la frise Fil Rouge, le filtre rapide par application et le ciblage par ancre `#pont-...`.
 */
export default function EcosystemBridgesPage({
  sectionHash = '',
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const [selectedApp, setSelectedApp] = useState('all');
  const [highlightedAnchorId, setHighlightedAnchorId] = useState('');

  const visibleBridges = useMemo(
    () => getBridgesForApp(selectedApp, { includeHubSatellites: true }),
    [selectedApp]
  );

  // Ciblage automatique par ancre `#pont-...` (réinitialise le filtre si besoin et fait défiler)
  useEffect(() => {
    const cleanAnchor = String(sectionHash || '').replace(/^#/, '').trim();
    const targetBridge = cleanAnchor ? ECOSYSTEM_BRIDGES_BY_ANCHOR[cleanAnchor] : null;
    if (!targetBridge) {
      setHighlightedAnchorId('');
      return;
    }

    if (
      selectedApp !== 'all' &&
      !bridgeConnectsApp(targetBridge, selectedApp, { includeHubSatellites: true })
    ) {
      setSelectedApp('all');
    }

    setHighlightedAnchorId(cleanAnchor);
    const timer = setTimeout(() => {
      const cardEl = document.getElementById(cleanAnchor);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);

    return () => clearTimeout(timer);
  }, [sectionHash, selectedApp]);

  const handleBackToRoda = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath('/#roda-ecosysteme');
  };

  const handleFocusBridge = (anchorId) => {
    onNavigatePath(`/ecosysteme#${anchorId}`);
  };

  return (
    <section className="paper-texture py-10 sm:py-14 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {isAdminPreviewMode && (
          <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold shadow-xs">
            <Eye className="w-4 h-4 text-amber-800 shrink-0" />
            <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
          </div>
        )}

        {/* En-tête Cordel & bouton retour Roda */}
        <header className="bg-white/95 xilo-border rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#4a2e1b] text-[#fdf6e7] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-amber-300" />
              <span>{t('ecosystemPanel.badge')}</span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={String(language || 'fr').toLowerCase().startsWith('pt') ? '/guides/pt' : '/guides'}
                onClick={(event) => {
                  if (isModifiedLinkClick(event)) return;
                  event.preventDefault();
                  onNavigatePath(String(language || 'fr').toLowerCase().startsWith('pt') ? '/guides/pt' : '/guides');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f4e8cf] hover:bg-[#ebdab6] text-[#4a2e1b] font-bold text-xs border-2 border-[#8b4513]/40 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#8b4513]" />
                <span>{t('carnet.badge')}</span>
              </a>
              <a
                href="/#roda-ecosysteme"
                onClick={handleBackToRoda}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-xs border-2 border-[#4a2e1b] shadow-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t('ecosystemPanel.backToRoda')}</span>
              </a>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-cordel text-[#4a2e1b]">
            {t('ecosystemPanel.title')}
          </h1>
          <p className="text-sm sm:text-base text-[#5c3a21] leading-relaxed max-w-4xl">
            {t('ecosystemPanel.subtitle')}
          </p>
        </header>

        {/* Frise « Le Fil Rouge d'une Troupe » */}
        <EcosystemFilRouge
          language={language}
          t={t}
          onNavigatePath={onNavigatePath}
          onFocusBridge={handleFocusBridge}
        />

        {/* Filtre rapide par application */}
        <div className="bg-white/90 xilo-border rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8b4513]">
              <Filter className="w-4 h-4" />
              <span>{t('ecosystemPanel.filterLabel')}</span>
            </span>
            <span className="text-xs font-bold text-[#6e370f]">
              {visibleBridges.length} / {ECOSYSTEM_BRIDGES.length} {t('ecosystemPanel.bridgesCountUnit')}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedApp('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                selectedApp === 'all'
                  ? 'bg-[#4a2e1b] text-[#fdf6e7] border-[#2c1d11]'
                  : 'bg-[#fdf6e7] text-[#4a2e1b] border-[#8b4513]/30 hover:border-[#8b4513]'
              }`}
            >
              {t('ecosystemPanel.filterAll')} ({ECOSYSTEM_BRIDGES.length})
            </button>

            {ECOSYSTEM_NODES.map((node) => {
              const isSelected = selectedApp === node.slug;
              const count = getBridgesForApp(node.slug, { includeHubSatellites: true }).length;
              return (
                <button
                  key={node.slug}
                  type="button"
                  onClick={() => setSelectedApp(node.slug)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#8b4513] text-[#fdf6e7] border-[#4a2e1b]'
                      : 'bg-[#fdf6e7] text-[#4a2e1b] border-[#8b4513]/30 hover:border-[#8b4513]'
                  }`}
                >
                  <img
                    src={node.logoPath}
                    alt={node.name}
                    className="w-4 h-4 rounded-full object-contain bg-white"
                  />
                  <span>{node.name}</span>
                  <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grille des 10 fiches-ponts détaillées */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleBridges.map((bridge) => (
            <EcosystemBridgeCard
              key={bridge.id}
              bridge={bridge}
              language={language}
              t={t}
              isHighlighted={highlightedAnchorId === bridge.anchorId}
              onNavigatePath={onNavigatePath}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
