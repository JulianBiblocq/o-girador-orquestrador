import React from 'react';
import { Compass, ExternalLink, Eye, EyeOff, Sparkles } from 'lucide-react';
import { isModifiedLinkClick } from '../../../utils/routeMatcher';
import { ADMIN_PREVIEW_APP_LINKS, ADMIN_PREVIEW_MAIN_LINKS } from './hubDisplayTogglesConfig';

/**
 * Carte résumé d'état des interrupteurs vitrine et encart d'accès rapide Aperçu Admin.
 */
export default function HubDisplaySummaryCard({ settings, toggles, onNavigatePath, t }) {
  const handleInternalLink = (event, targetPath) => {
    if (!onNavigatePath || isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(targetPath);
  };

  return (
    <div className="bg-gradient-to-r from-[#f7eed9] to-[#faebd7] border-2 border-[#8b4513]/30 rounded-2xl p-5 shadow-xs space-y-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#4a2e1b] font-cordel">
            <Sparkles className="w-4 h-4 text-[#e67e22]" />
            <span>{t('admin.hubDisplay.summaryTitle')}</span>
          </div>
          <a
            href="/"
            onClick={(e) => handleInternalLink(e, '/')}
            className="text-xs font-bold text-[#8b4513] hover:text-[#4a2e1b] flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>{t('admin.hubDisplay.viewHome')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {toggles.map((item) => {
            const isVisible = !!settings[item.id];
            const cardTone = isVisible
              ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900 shadow-xs'
              : 'bg-white/60 border-gray-200 text-gray-500';
            const badgeTone = isVisible ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600';
            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-xl border-2 transition-all flex items-center justify-between gap-2 ${cardTone}`}
              >
                <div className="flex items-center gap-2 truncate">
                  {isVisible ? <Eye className="w-4 h-4 text-emerald-600 shrink-0" /> : <EyeOff className="w-4 h-4 text-gray-400 shrink-0" />}
                  <span className="text-xs font-bold truncate">{t(item.titleKey)}</span>
                </div>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded shrink-0 ${badgeTone}`}>
                  {isVisible ? t('admin.hubDisplay.badgeVisible') : t('admin.hubDisplay.badgeHidden')}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-[#8b4513]/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#4a2e1b] font-cordel">
            <Compass className="w-4 h-4 text-[#8b4513]" />
            <span>{t('admin.hubDisplay.preview.title')}</span>
          </div>
          <span className="text-[11px] font-medium text-[#8b4513]">{t('admin.hubDisplay.preview.hint')}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {ADMIN_PREVIEW_MAIN_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.path}
              onClick={(e) => handleInternalLink(e, link.path)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] text-xs font-bold transition-colors shadow-xs"
            >
              {t(link.labelKey)}
            </a>
          ))}
          {ADMIN_PREVIEW_APP_LINKS.map((app) => (
            <a
              key={app.slug}
              href={app.path}
              onClick={(e) => handleInternalLink(e, app.path)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/85 hover:bg-white text-[#4a2e1b] border border-[#8b4513]/35 hover:border-[#8b4513] text-xs font-semibold transition-colors"
            >
              {app.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
