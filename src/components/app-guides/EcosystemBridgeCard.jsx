import React from 'react';
import { ArrowLeftRight, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  ECOSYSTEM_NODES_BY_SLUG,
  resolveLocalizedField,
} from '../../data/ecosystem/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';

function AppMiniPill({ node, onNavigatePath }) {
  if (!node) return null;
  const href = node.slug === 'orquestrador' ? '/' : `/applications/${node.slug}`;
  const handleClick = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(href);
  };
  return (
    <a
      href={href}
      onClick={handleClick}
      className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl border-2 bg-[#fdf6e7] hover:bg-[#f4e8cf] transition-colors"
      style={{ borderColor: node.palette.border }}
    >
      <img
        src={node.logoPath}
        alt={`O Girador ${node.name}`}
        className="w-6 h-6 rounded-full object-contain bg-white p-0.5 border border-[#8b4513]/20"
      />
      <span className="text-xs font-black font-cordel text-[#4a2e1b]">{node.name}</span>
    </a>
  );
}

/**
 * Fiche détaillée d'un pont d'interconnexion dans le 8e panneau `/ecosysteme`.
 * Porte `id={bridge.anchorId}` pour le ciblage direct depuis la Roda.
 */
export default function EcosystemBridgeCard({
  bridge,
  language,
  t,
  isHighlighted,
  onNavigatePath,
}) {
  const fromNode = ECOSYSTEM_NODES_BY_SLUG[bridge.from];
  const toNode = ECOSYSTEM_NODES_BY_SLUG[bridge.to];
  const isTwoWay = bridge.direction === 'two-way';
  const isHub = bridge.layer === 'hub';
  const payloads = resolveLocalizedField(bridge.payloadItems, language) || [];
  const layerLabelKey = `ecosystemPanel.layers.${bridge.layer}`;

  return (
    <article
      id={bridge.anchorId}
      className={`scroll-mt-24 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all ${
        isHighlighted
          ? 'bg-[#fffbeb] border-3 border-[#b45309] ring-4 ring-amber-400/60 shadow-xl'
          : 'bg-white/95 xilo-border'
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <AppMiniPill node={fromNode} onNavigatePath={onNavigatePath} />
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f4e8cf] border border-[#8b4513]/40 text-[#8b4513]"
              title={isTwoWay ? t('ecosystemRoda.directionTwoWay') : t('ecosystemRoda.directionOneWay')}
            >
              {isTwoWay ? <ArrowLeftRight className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </span>
            {isHub ? (
              <span className="inline-flex items-center px-3 py-1 rounded-xl bg-amber-100 border-2 border-amber-500 text-xs font-black font-cordel text-amber-950">
                {t('ecosystemRoda.allSixApps')}
              </span>
            ) : (
              <AppMiniPill node={toNode} onNavigatePath={onNavigatePath} />
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isHighlighted && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-extrabold">
                <Sparkles className="w-3 h-3" />
                <span>{t('ecosystemPanel.targetedBridgeBadge')}</span>
              </span>
            )}
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#fdf6e7] border border-[#8b4513]/30 text-[#8b4513]">
              {t(layerLabelKey)}
            </span>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg sm:text-xl font-black font-cordel text-[#4a2e1b]">
              {resolveLocalizedField(bridge.shortLabel, language)}
            </h3>
            <span className="text-[11px] font-bold text-[#8b4513]">
              ({isTwoWay ? t('ecosystemRoda.directionTwoWay') : t('ecosystemRoda.directionOneWay')})
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#5c3a21] leading-relaxed mt-1.5">
            {resolveLocalizedField(bridge.summary, language)}
          </p>
        </div>

        <div className="bg-[#fdf6e7] rounded-xl p-3.5 border border-[#8b4513]/20 space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8b4513]">
            {t('ecosystemPanel.payloadHeading')}
          </p>
          <ul className="space-y-1.5 text-xs text-[#4a2e1b]">
            {payloads.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8b4513] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {isHub && Array.isArray(bridge.connectedSlugs) && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {bridge.connectedSlugs.map((slug) => (
              <AppMiniPill
                key={slug}
                node={ECOSYSTEM_NODES_BY_SLUG[slug]}
                onNavigatePath={onNavigatePath}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
