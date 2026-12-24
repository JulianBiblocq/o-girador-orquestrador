import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Eye } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import { computeRodaHighlightState, resolveRodaInteraction } from './rodaInteraction.js';
import EcosystemRodaSvg from './EcosystemRodaSvg.jsx';
import RodaBridgeInfoCard from './RodaBridgeInfoCard.jsx';

/**
 * Section d'accueil Cordel hébergeant la Roda interactive des 7 applications O Girador.
 * N'est montée que si `canViewEcosystemGuides === true`.
 */
export default function EcosystemRodaSection({
  canViewEcosystemGuides,
  isAdminPreviewMode,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const activeItem = hoveredItem || selectedItem;
  const highlightState = useMemo(
    () => computeRodaHighlightState(activeItem),
    [activeItem]
  );

  if (!canViewEcosystemGuides) return null;

  const handleActivateBridge = (bridge, pointerType) => {
    const decision = resolveRodaInteraction({
      kind: 'bridge',
      id: bridge.id,
      anchorId: bridge.anchorId,
      pointerType,
      selectedItem,
    });
    if (decision.action === 'navigate' && decision.targetPath) {
      setSelectedItem(null);
      onNavigatePath(decision.targetPath);
      return;
    }
    setSelectedItem(decision.nextSelected);
  };

  const handleActivateNode = (slug, pointerType) => {
    const decision = resolveRodaInteraction({
      kind: 'node',
      id: slug,
      pointerType,
      selectedItem,
    });
    if (decision.action === 'navigate' && decision.targetPath) {
      setSelectedItem(null);
      onNavigatePath(decision.targetPath);
      return;
    }
    setSelectedItem(decision.nextSelected);
  };

  const handleOpenEighthPanel = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath('/ecosysteme');
  };

  return (
    <section
      id="roda-ecosysteme"
      className="paper-texture py-14 sm:py-20 border-b-2 border-[#4a2e1b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {isAdminPreviewMode && (
          <div className="max-w-3xl mx-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold shadow-xs">
            <Eye className="w-4 h-4 text-amber-800 shrink-0" />
            <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
          </div>
        )}

        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#4a2e1b] text-[#fdf6e7] text-xs font-bold uppercase tracking-wider rounded">
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('ecosystemRoda.badge')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-cordel text-[#4a2e1b]">
            {t('ecosystemRoda.title')}
          </h2>
          <p className="text-xs sm:text-base text-[#6e370f] font-medium leading-relaxed">
            {t('ecosystemRoda.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 bg-[#fdf6e7]/90 xilo-border rounded-2xl p-3 sm:p-5">
            <EcosystemRodaSvg
              language={language}
              highlightState={highlightState}
              hoveredItem={hoveredItem}
              selectedItem={selectedItem}
              onHoverItem={setHoveredItem}
              onClearHover={() => setHoveredItem(null)}
              onActivateBridge={handleActivateBridge}
              onActivateNode={handleActivateNode}
              onClearSelection={() => setSelectedItem(null)}
              ariaLabel={t('ecosystemRoda.svgAriaLabel')}
            />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <RodaBridgeInfoCard
              activeItem={activeItem}
              isTouchSelected={Boolean(selectedItem && !hoveredItem)}
              language={language}
              t={t}
              onNavigatePath={onNavigatePath}
              onSelectBridge={(bridgeId) => setSelectedItem({ kind: 'bridge', id: bridgeId })}
            />
          </div>
        </div>

        {/* Bannière d'accès au 8e panneau dédié aux interconnexions */}
        <div className="bg-gradient-to-r from-[#4a2e1b] via-[#6e370f] to-[#8b4513] text-[#fdf6e7] rounded-2xl p-5 sm:p-7 border-2 border-[#2c1d11] shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
              {t('ecosystemRoda.eighthPanelKicker')}
            </span>
            <h3 className="text-lg sm:text-xl font-black font-cordel text-white">
              {t('ecosystemRoda.eighthPanelTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-amber-100/90">
              {t('ecosystemRoda.eighthPanelSubtitle')}
            </p>
          </div>
          <a
            href="/ecosysteme"
            onClick={handleOpenEighthPanel}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#fdf6e7] hover:bg-amber-100 text-[#4a2e1b] font-extrabold text-xs sm:text-sm border-2 border-amber-400 shadow-md transition-all shrink-0"
          >
            <span>{t('ecosystemRoda.eighthPanelCta')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
