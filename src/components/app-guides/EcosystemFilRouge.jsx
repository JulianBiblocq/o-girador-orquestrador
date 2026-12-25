import React from 'react';
import { ArrowRight, Route } from 'lucide-react';
import {
  ECOSYSTEM_FIL_ROUGE_STEPS,
  ECOSYSTEM_NODES_BY_SLUG,
  resolveLocalizedField,
} from '../../data/ecosystem/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';

/**
 * Frise « Le Fil Rouge d'une Troupe » en 6 étapes concrètes illustrant
 * le parcours complet d'un morceau à travers les 7 applications O Girador.
 */
export default function EcosystemFilRouge({ language, t, onNavigatePath, onFocusBridge }) {
  const handleAppLink = (event, slug) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(slug === 'orquestrador' ? '/' : `/applications/${slug}`);
  };

  return (
    <div className="bg-white/90 xilo-border rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8b4513]">
            <Route className="w-3.5 h-3.5" />
            <span>{t('ecosystemPanel.filRougeKicker')}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-cordel text-[#4a2e1b]">
            {t('ecosystemPanel.filRougeTitle')}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#6e370f] max-w-xl">
          {t('ecosystemPanel.filRougeSubtitle')}
        </p>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ECOSYSTEM_FIL_ROUGE_STEPS.map((step) => {
          const primaryNode = ECOSYSTEM_NODES_BY_SLUG[step.slug];
          const secondaryNode = step.secondarySlug
            ? ECOSYSTEM_NODES_BY_SLUG[step.secondarySlug]
            : null;
          return (
            <li
              key={step.step}
              className="relative bg-[#fdf6e7] border-2 border-[#8b4513]/30 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#8b4513] transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#4a2e1b] text-[#fdf6e7] text-xs font-black flex items-center justify-center shrink-0">
                    {step.step}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {primaryNode && (
                      <a
                        href={`/applications/${primaryNode.slug}`}
                        onClick={(e) => handleAppLink(e, primaryNode.slug)}
                        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white border border-[#8b4513]/30 text-[11px] font-bold text-[#4a2e1b] hover:bg-[#f4e8cf] transition-colors"
                      >
                        <img
                          src={primaryNode.logoPath}
                          alt={primaryNode.name}
                          className="w-4 h-4 object-contain"
                        />
                        <span>{primaryNode.name}</span>
                      </a>
                    )}
                    {secondaryNode && (
                      <a
                        href={secondaryNode.slug === 'orquestrador' ? '/' : `/applications/${secondaryNode.slug}`}
                        onClick={(e) => handleAppLink(e, secondaryNode.slug)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#8b4513]/30 text-[11px] font-bold text-[#4a2e1b] hover:bg-[#f4e8cf] transition-colors"
                      >
                        <img
                          src={secondaryNode.logoPath}
                          alt={secondaryNode.name}
                          className="w-4 h-4 object-contain"
                        />
                        <span>{secondaryNode.name}</span>
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-black font-cordel text-[#4a2e1b]">
                  {resolveLocalizedField(step.title, language)}
                </h3>
                <p className="text-xs text-[#5c3a21] leading-relaxed">
                  {resolveLocalizedField(step.description, language)}
                </p>
              </div>

              {step.bridgeAnchorId && (
                <button
                  type="button"
                  onClick={() => onFocusBridge(step.bridgeAnchorId)}
                  className="self-start inline-flex items-center gap-1 text-[11px] font-extrabold text-[#8b4513] hover:text-[#4a2e1b] transition-colors cursor-pointer"
                >
                  <span>{t('ecosystemPanel.jumpToBridge')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
