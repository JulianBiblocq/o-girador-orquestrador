import React, { useMemo, useState } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import { computeRodaHighlightState } from './rodaInteraction.js';
import EcosystemRodaSvg from './EcosystemRodaSvg.jsx';
import RodaAppSummaryCard from './RodaAppSummaryCard.jsx';

/**
 * Section d'accueil principale présentant la Roda gravée façon xilogravura
 * des 6 outils O Girador et la fiche résumée adaptée à l'univers actif.
 */
export default function EcosystemRodaSection({
  activeUniverse = 'maracatu',
  canViewEcosystemGuides = true,
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedSlug, setSelectedSlug] = useState('organizador');

  const previewNodeSlug = hoveredItem?.kind === 'node' ? hoveredItem.id : selectedSlug;
  const activeHighlightItem = hoveredItem || { kind: 'node', id: selectedSlug };

  const highlightState = useMemo(
    () => computeRodaHighlightState(activeHighlightItem),
    [activeHighlightItem.kind, activeHighlightItem.id]
  );

  const handleActivateNode = (slug) => {
    setSelectedSlug(slug);
    setHoveredItem(null);
  };

  const handleActivateBridge = (bridge) => {
    if (!canViewEcosystemGuides || !bridge?.anchorId) return;
    onNavigatePath(`/ecosysteme#${bridge.anchorId}`);
  };

  const handleOpenConnections = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath('/ecosysteme');
  };

  return (
    <section
      id="roda-ecosysteme"
      className="paper-texture py-8 sm:py-10 border-b-2 border-[#4a2e1b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {isAdminPreviewMode && (
          <div className="max-w-3xl mx-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold">
            <Eye className="w-4 h-4 text-amber-800 shrink-0" />
            <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 bg-[#fdf6e7]/90 xilo-border rounded-2xl p-2 sm:p-4">
            <EcosystemRodaSvg
              language={language}
              highlightState={highlightState}
              hoveredItem={hoveredItem}
              selectedItem={{ kind: 'node', id: selectedSlug }}
              onHoverItem={setHoveredItem}
              onClearHover={() => setHoveredItem(null)}
              onActivateBridge={handleActivateBridge}
              onActivateNode={handleActivateNode}
              onClearSelection={() => setHoveredItem(null)}
              ariaLabel={t('ecosystemRoda.svgAriaLabel')}
            />
          </div>

          <div className="lg:col-span-5 space-y-3">
            <RodaAppSummaryCard
              activeSlug={previewNodeSlug}
              activeUniverse={activeUniverse}
              isLocked={!hoveredItem && Boolean(selectedSlug)}
              canViewEcosystemGuides={canViewEcosystemGuides}
              onNavigatePath={onNavigatePath}
            />
            <p className="text-center text-xs text-[#6e370f]/85 font-medium px-2">
              {t('ecosystemRoda.interactionHint')}
            </p>
          </div>
        </div>

        {canViewEcosystemGuides && (
          <div className="text-center pt-1">
            <a
              href="/ecosysteme"
              onClick={handleOpenConnections}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#6e370f] hover:text-[#2c1d11] underline underline-offset-4 decoration-[#8b4513]/45 hover:decoration-[#4a2e1b] transition-colors"
            >
              <span>{t('ecosystemRoda.discreteConnectionsLink')}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
