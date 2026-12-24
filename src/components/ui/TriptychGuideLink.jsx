import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';

/**
 * Raccord discret affiché sur les cartes de TriptychSection vers `/applications/<slug>`
 * uniquement lorsque les guides d'écosystème sont visibles (`canViewEcosystemGuides === true`).
 */
export default function TriptychGuideLink({
  slug,
  visible = false,
  onNavigatePath,
  variant = 'dark',
}) {
  const { t } = useLanguage();
  if (!visible || !slug || !onNavigatePath) return null;

  const targetPath = `/applications/${slug}`;
  const isLight = variant === 'light';
  const styleClass = isLight
    ? 'bg-[#f4e8cf]/85 hover:bg-[#e9d7b3] text-[#4a2e1b] border-[#8b4513]/35'
    : 'bg-white/10 hover:bg-white/20 text-white border-white/25';

  const handleClick = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(targetPath);
  };

  return (
    <a
      href={targetPath}
      onClick={handleClick}
      className={`mb-4 w-full inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border text-xs font-bold transition-colors ${styleClass}`}
    >
      <span className="inline-flex items-center gap-2">
        <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-85" />
        <span>{t('ecosystemRoda.triptychGuideLink')}</span>
      </span>
      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
    </a>
  );
}
