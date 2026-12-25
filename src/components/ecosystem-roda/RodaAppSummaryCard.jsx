import React, { useState } from 'react';
import { ArrowRight, ExternalLink, BookOpen, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { useAuth } from '../../hooks/useAuth.js';
import {
  getEcosystemUrl,
  getMostradorDemoUrl,
  getOrganizadorDemoUrl,
} from '../../constants/ecosystemUrls.js';
import { launchCrossApp } from '../../utils/crossAppAuth.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import {
  getCentralHubSummary,
  getUniverseAppSummary,
} from '../../data/ecosystem/universeAppSummaries.js';

/**
 * Fiche résumée sobre affichée à droite de la Roda gravée.
 * Zéro badge technique, zéro lien Code Source : 2 phrases de musicien,
 * 3 repères simples et 2 boutons d'action clairs.
 */
export default function RodaAppSummaryCard({
  activeSlug = 'organizador',
  activeUniverse = 'maracatu',
  isLocked = false,
  canViewEcosystemGuides = true,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const { currentUser } = useAuth();
  const [launching, setLaunching] = useState(false);

  const isHub = activeSlug === 'orquestrador';
  const summary = isHub
    ? getCentralHubSummary(language)
    : getUniverseAppSummary(activeSlug, activeUniverse, language) ||
      getUniverseAppSummary('organizador', activeUniverse, language);

  const handleSpaNav = (targetPath) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(targetPath);
  };

  const resolveLaunchAction = () => {
    if (summary.slug === 'organizador') {
      if (currentUser) {
        return {
          url: getEcosystemUrl('organizador'),
          label: summary.launchConnectedLabel,
          useSso: true,
        };
      }
      return { url: getOrganizadorDemoUrl(), label: summary.launchLabel, useSso: false };
    }
    if (summary.slug === 'mostrador') {
      return { url: getMostradorDemoUrl(), label: summary.launchLabel, useSso: false };
    }
    return {
      url: getEcosystemUrl(summary.slug),
      label: summary.launchLabel,
      useSso: Boolean(currentUser),
    };
  };

  const handleLaunch = async (event, launch) => {
    if (!launch.useSso) return;
    event.preventDefault();
    if (launching) return;
    setLaunching(true);
    try {
      await launchCrossApp(launch.url, { appKey: summary.slug, appLabel: summary.name });
    } finally {
      setLaunching(false);
    }
  };

  const launch = isHub ? null : resolveLaunchAction();

  return (
    <div className="bg-[#fdf6e7]/95 xilo-border rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-3.5">
        <img
          src={summary.logoPath}
          alt={summary.name}
          className="w-14 h-14 rounded-full object-contain bg-white border-2 border-[#4a2e1b] p-1 shrink-0"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-black font-cordel text-[#4a2e1b] leading-tight truncate">
              {summary.name}
            </h3>
            {isLocked && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#f4e8cf] text-[#6e370f] border border-[#8b4513]/30 shrink-0">
                {t('ecosystemRoda.selectedBadge')}
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-[#8b4513] mt-0.5">{summary.subtitle}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm text-[#2c1d11] leading-relaxed">
        {summary.sentences.map((sentence, idx) => (
          <p key={idx}>{sentence}</p>
        ))}
      </div>

      <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#4a2e1b] bg-[#f4e8cf]/55 rounded-xl p-3.5 border border-[#8b4513]/20">
        {summary.highlights.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="text-[#8b4513] font-black leading-5" aria-hidden="true">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {isHub ? (
        <div className="flex flex-col gap-2.5 pt-1">
          {canViewEcosystemGuides && (
            <a
              href={summary.guidesPath}
              onClick={handleSpaNav(summary.guidesPath)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] font-bold text-xs sm:text-sm border-2 border-[#2c1d11] transition-colors"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{t('carnet.badge')}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          )}
          <a
            href="/espace-client"
            onClick={handleSpaNav('/espace-client')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#f4e8cf] text-[#4a2e1b] font-bold text-xs sm:text-sm border-2 border-[#8b4513]/40 transition-colors"
          >
            <Users className="w-4 h-4 shrink-0 text-[#8b4513]" />
            <span>{t('ecosystemRoda.openGroupSpace')}</span>
          </a>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5 pt-1">
          {canViewEcosystemGuides && (
            <a
              href={summary.manualPath}
              onClick={handleSpaNav(summary.manualPath)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] font-bold text-xs sm:text-sm border-2 border-[#2c1d11] transition-colors"
            >
              <span>{t('ecosystemRoda.viewManualCta')}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          )}
          <a
            href={launch.url}
            target={launch.useSso ? undefined : '_blank'}
            rel={launch.useSso ? undefined : 'noopener noreferrer'}
            onClick={(event) => handleLaunch(event, launch)}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#f4e8cf] text-[#4a2e1b] font-bold text-xs sm:text-sm border-2 border-[#8b4513]/45 transition-colors ${
              launching ? 'opacity-60 pointer-events-none' : ''
            }`}
          >
            <span>{launch.label}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#8b4513]" />
          </a>
        </div>
      )}
    </div>
  );
}
