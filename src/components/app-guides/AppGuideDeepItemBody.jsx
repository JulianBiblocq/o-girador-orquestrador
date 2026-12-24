import React from 'react';
import { ArrowRight, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { resolveCarnetArticlePath, resolveCarnetText } from '../../data/ecosystem/carnet/carnetRegistry.js';

/**
 * Corps déplié d'un accordéon Niveau 2 (`<details>`).
 * Gère les guides simples (`steps`) ainsi que les doubles points de vue Membre / Bureau
 * issus d'`o-girador-organizador`, et n'affiche le lien `/guides/...` que pour un vrai article Carnet.
 */
export default function AppGuideDeepItemBody({ article, language, onSpaNav }) {
  const { t } = useLanguage();
  const hasDoubleView = Boolean(article.memberView || article.managerView);
  const hasCarnetLink = Boolean(
    (article.slugs && (article.slugs.fr || article.slugs.pt)) || article.carnetPath
  );
  const articlePath = article.carnetPath || (hasCarnetLink ? resolveCarnetArticlePath(article, language) : null);

  return (
    <div className="px-4 pb-4 pt-2 border-t border-[#8b4513]/15 space-y-3">
      {hasDoubleView ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {article.memberView && (
            <div className="rounded-xl bg-white border border-[#8b4513]/20 p-3.5 space-y-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
                <Users className="w-3.5 h-3.5 text-emerald-700" />
                <span>{t('appGuide.deepMemberViewLabel')}</span>
              </p>
              <p className="text-xs font-bold text-[#4a2e1b]">
                {resolveCarnetText(article.memberView.title, article, language)}
              </p>
              <p className="text-[11px] text-[#5c3a21] leading-relaxed">
                {resolveCarnetText(article.memberView.summary, article, language)}
              </p>
              <ul className="space-y-1 text-[11px] text-[#2c1d11]">
                {(article.memberView.sections || []).slice(0, 4).map((sec, idx) => (
                  <li key={idx}>
                    <strong className="text-[#4a2e1b]">
                      {resolveCarnetText(sec.heading, article, language)} :
                    </strong>{' '}
                    {resolveCarnetText(sec.text, article, language)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {article.managerView && (
            <div className="rounded-xl bg-[#faf3e3] border border-[#8b4513]/25 p-3.5 space-y-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#8b4513]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8b4513]" />
                <span>{t('appGuide.deepManagerViewLabel')}</span>
              </p>
              <p className="text-xs font-bold text-[#4a2e1b]">
                {resolveCarnetText(article.managerView.title, article, language)}
              </p>
              <p className="text-[11px] text-[#5c3a21] leading-relaxed">
                {resolveCarnetText(article.managerView.summary, article, language)}
              </p>
              <ol className="space-y-1 text-[11px] text-[#2c1d11]">
                {(article.managerView.workflowSteps || []).slice(0, 5).map((ws, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="font-mono font-extrabold text-[#8b4513] shrink-0">
                      {ws.step || idx + 1}.
                    </span>
                    <span>
                      <strong>{resolveCarnetText(ws.title, article, language)}</strong> —{' '}
                      {resolveCarnetText(ws.desc, article, language)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      ) : (
        <ol className="space-y-1.5 text-xs text-[#2c1d11]">
          {(article.steps || []).slice(0, 6).map((step, idx) => (
            <li key={step.id || idx} className="flex items-start gap-2">
              <span className="font-mono font-extrabold text-[#8b4513] shrink-0">
                {idx + 1}.
              </span>
              <span>{resolveCarnetText(step.title, article, language)}</span>
            </li>
          ))}
        </ol>
      )}

      {articlePath && (
        <a
          href={articlePath}
          onClick={onSpaNav(articlePath)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold transition-colors"
        >
          <span>{t('appGuide.readFullIllustratedGuide')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}
