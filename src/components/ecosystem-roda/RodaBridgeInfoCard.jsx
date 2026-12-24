import React from 'react';
import { ArrowLeftRight, ArrowRight, Layers } from 'lucide-react';
import {
  ECOSYSTEM_BRIDGES_BY_ID,
  ECOSYSTEM_NODES_BY_SLUG,
  getBridgesForApp,
  resolveLocalizedField,
} from '../../data/ecosystem/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import RodaInfoCardIdle from './RodaInfoCardIdle.jsx';

/**
 * Cartouche Cordel dédié affichant les détails de l'élément survolé ou sélectionné
 * sur la Roda, garantissant une ergonomie 2-temps lisible et jamais coupée sur mobile.
 */
export default function RodaBridgeInfoCard({
  activeItem,
  isTouchSelected,
  language,
  t,
  onNavigatePath,
  onSelectBridge,
}) {
  const handleLinkClick = (event, targetPath) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(targetPath);
  };

  if (activeItem?.kind === 'bridge') {
    const bridge = ECOSYSTEM_BRIDGES_BY_ID[activeItem.id];
    if (!bridge) return null;
    const fromNode = ECOSYSTEM_NODES_BY_SLUG[bridge.from];
    const toNode = ECOSYSTEM_NODES_BY_SLUG[bridge.to];
    const isTwoWay = bridge.direction === 'two-way';
    const isHub = bridge.layer === 'hub';
    const targetPath = `/ecosysteme#${bridge.anchorId}`;
    const payloads = resolveLocalizedField(bridge.payloadItems, language) || [];

    return (
      <div className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img src={fromNode.logoPath} alt={fromNode.name} className="w-8 h-8 rounded-full border border-[#8b4513]/30 bg-[#fdf6e7] p-0.5 object-contain" />
            <span className="font-black font-cordel text-sm text-[#4a2e1b]">{fromNode.name}</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#f4e8cf] text-[#8b4513] text-xs font-extrabold">
              {isTwoWay ? <ArrowLeftRight className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </span>
            {isHub ? (
              <span className="font-bold text-xs text-[#8b4513] bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
                {t('ecosystemRoda.allSixApps')}
              </span>
            ) : (
              <>
                <img src={toNode.logoPath} alt={toNode.name} className="w-8 h-8 rounded-full border border-[#8b4513]/30 bg-[#fdf6e7] p-0.5 object-contain" />
                <span className="font-black font-cordel text-sm text-[#4a2e1b]">{toNode.name}</span>
              </>
            )}
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#fdf6e7] border border-[#8b4513]/30 text-[#8b4513]">
            {isTwoWay ? t('ecosystemRoda.directionTwoWay') : t('ecosystemRoda.directionOneWay')}
          </span>
        </div>

        <div>
          <h3 className="text-lg sm:text-xl font-black font-cordel text-[#4a2e1b]">
            {resolveLocalizedField(bridge.shortLabel, language)}
          </h3>
          <p className="text-xs sm:text-sm text-[#5c3a21] leading-relaxed mt-1.5">
            {resolveLocalizedField(bridge.summary, language)}
          </p>
        </div>

        <ul className="space-y-1.5 text-xs text-[#4a2e1b] bg-[#fdf6e7] rounded-xl p-3.5 border border-[#8b4513]/20">
          {payloads.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#c5631c] font-black mt-0.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {isTouchSelected && (
            <span className="text-[11px] font-semibold text-[#8b4513]">
              {t('ecosystemRoda.secondTapHint')}
            </span>
          )}
          <a
            href={targetPath}
            onClick={(e) => handleLinkClick(e, targetPath)}
            className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-extrabold text-xs sm:text-sm border-2 border-[#4a2e1b] shadow-sm transition-colors"
          >
            <span>{t('ecosystemRoda.viewBridgeDetail')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  if (activeItem?.kind === 'node') {
    const node = ECOSYSTEM_NODES_BY_SLUG[activeItem.id];
    if (!node) return null;
    const targetPath = `/applications/${node.slug}`;
    const connectedBridges = getBridgesForApp(node.slug, {
      includeHubSatellites: node.slug === 'orquestrador',
    });

    return (
      <div className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-3.5">
          <img
            src={node.logoPath}
            alt={`O Girador ${node.name}`}
            className="w-14 h-14 rounded-2xl object-contain p-1.5 border-2"
            style={{ backgroundColor: node.palette.bg, borderColor: node.palette.border }}
          />
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8b4513]">
              O Girador
            </span>
            <h3 className="text-xl font-black font-cordel text-[#4a2e1b]">{node.name}</h3>
            <p className="text-xs font-semibold text-[#6e370f]">
              {resolveLocalizedField(node.roleTag, language)}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b4513] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>{t('ecosystemRoda.connectedBridgesLabel')} ({connectedBridges.length})</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {connectedBridges.map((bridge) => (
              <button
                key={bridge.id}
                type="button"
                onClick={() => onSelectBridge(bridge.id)}
                className="text-left text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#fdf6e7] hover:bg-[#f4e8cf] text-[#4a2e1b] border border-[#8b4513]/30 transition-colors cursor-pointer"
              >
                {bridge.direction === 'two-way' ? '↔ ' : '→ '}
                {resolveLocalizedField(bridge.shortLabel, language)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {isTouchSelected && (
            <span className="text-[11px] font-semibold text-[#8b4513]">
              {t('ecosystemRoda.secondTapHint')}
            </span>
          )}
          <a
            href={targetPath}
            onClick={(e) => handleLinkClick(e, targetPath)}
            className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-extrabold text-xs sm:text-sm border-2 border-[#4a2e1b] shadow-sm transition-colors"
          >
            <span>{t('ecosystemRoda.discoverApp')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return <RodaInfoCardIdle t={t} />;
}
