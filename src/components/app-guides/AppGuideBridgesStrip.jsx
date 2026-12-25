import React from 'react';
import { ArrowLeftRight, ArrowRight, Compass, Link2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import {
  ECOSYSTEM_NODES_BY_SLUG,
  getBridgesForApp,
  resolveLocalizedField,
} from '../../data/ecosystem/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';

/**
 * Bandeau des ponts entrants/sortants reliés à une application `/applications/:slug`.
 * Expose des liens SPA directs vers `/ecosysteme#pont-<id>` et vers les fiches connectées.
 */
export default function AppGuideBridgesStrip({ slug, onNavigatePath }) {
  const { t, language } = useLanguage();
  const bridges = getBridgesForApp(slug, { includeHubSatellites: true });

  if (bridges.length === 0) return null;

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <section className="bg-white/95 xilo-border rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#4a2e1b] text-[#fdf6e7] text-[11px] font-bold uppercase tracking-wider">
            <Link2 className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('appGuide.bridgesKicker')}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b]">
            {t('appGuide.bridgesTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[#5c3a21]">
            {t('appGuide.bridgesSubtitle')}
          </p>
        </div>

        <a
          href="/ecosysteme"
          onClick={handleSpaNav('/ecosysteme')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f4e8cf] hover:bg-[#ebdab6] text-[#4a2e1b] font-extrabold text-xs border-2 border-[#8b4513]/40 transition-colors"
        >
          <Compass className="w-4 h-4 text-[#8b4513]" />
          <span>{t('ecosystemRoda.eighthPanelCta')}</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {bridges.map((bridge) => {
          const isTwoWay = bridge.direction === 'two-way';
          const fromNode = ECOSYSTEM_NODES_BY_SLUG[bridge.from];
          const toNode = ECOSYSTEM_NODES_BY_SLUG[bridge.to];
          const counterpartSlug =
            bridge.layer === 'hub'
              ? slug === 'orquestrador'
                ? null
                : 'orquestrador'
              : bridge.from === slug
                ? bridge.to
                : bridge.from;
          const counterpartNode = counterpartSlug ? ECOSYSTEM_NODES_BY_SLUG[counterpartSlug] : null;
          const bridgeHref = `/ecosysteme#${bridge.anchorId}`;

          return (
            <article
              key={bridge.id}
              className="rounded-xl bg-[#fdf6e7] border-2 border-[#8b4513]/25 p-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-black font-cordel text-[#4a2e1b]">
                    <span>{fromNode?.name}</span>
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-[#8b4513]/30 text-[#8b4513]">
                      {isTwoWay ? (
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <span>
                      {bridge.layer === 'hub'
                        ? t('ecosystemRoda.allSixApps')
                        : toNode?.name}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white border border-[#8b4513]/25 text-[#8b4513]">
                    {isTwoWay
                      ? t('ecosystemRoda.directionTwoWay')
                      : t('ecosystemRoda.directionOneWay')}
                  </span>
                </div>

                <h3 className="text-base font-black font-cordel text-[#4a2e1b]">
                  {resolveLocalizedField(bridge.shortLabel, language)}
                </h3>

                <p className="text-xs text-[#5c3a21] leading-relaxed">
                  {resolveLocalizedField(bridge.summary, language)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#8b4513]/15">
                <a
                  href={bridgeHref}
                  onClick={handleSpaNav(bridgeHref)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold transition-colors"
                >
                  <span>{t('appGuide.viewBridgeInPanel')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                {counterpartNode && counterpartNode.slug !== 'orquestrador' && (
                  <a
                    href={`/applications/${counterpartNode.slug}`}
                    onClick={handleSpaNav(`/applications/${counterpartNode.slug}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#f4e8cf] text-[#4a2e1b] border border-[#8b4513]/35 text-xs font-bold transition-colors"
                  >
                    <img
                      src={counterpartNode.logoPath}
                      alt={`O Girador ${counterpartNode.name}`}
                      className="w-4 h-4 rounded-full object-contain"
                    />
                    <span>{counterpartNode.name}</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
