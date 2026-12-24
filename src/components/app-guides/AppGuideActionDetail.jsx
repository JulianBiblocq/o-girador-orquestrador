import React from 'react';
import { Keyboard, Lightbulb, Target } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';
import AppGuideMediaPlayer from './AppGuideMediaPlayer.jsx';
import AfinadorDiagramSwitch from './diagrams/AfinadorDiagramSwitch.jsx';

/**
 * Panneau de détail d'une fiche d'action (partagé entre le panneau droit Desktop
 * et l'accordéon déplié sur Mobile/Tablette).
 */
export default function AppGuideActionDetail({ card }) {
  const { t, language } = useLanguage();
  if (!card) return null;

  const title = getGuideLocalizedText(card.title, language);
  const goal = getGuideLocalizedText(card.goal, language);
  const context = getGuideLocalizedText(card.context, language);
  const steps = getGuideLocalizedText(card.steps, language) || [];
  const tip = getGuideLocalizedText(card.tip, language);
  const shortcut = getGuideLocalizedText(card.shortcut, language);

  return (
    <div className="space-y-5">
      {/* En-tête de fiche : code, niveau, raccourci & titre */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md bg-[#4a2e1b] text-[#fdf6e7] font-mono text-xs font-extrabold">
            {card.code}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
              card.level === 'practice'
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-amber-50 text-amber-950 border-amber-400'
            }`}
          >
            {card.level === 'practice'
              ? t('appGuide.levelPractice')
              : t('appGuide.levelStudio')}
          </span>
          {shortcut && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#f4e8cf] text-[#4a2e1b] border border-[#8b4513]/30 text-[11px] font-mono font-bold">
              <Keyboard className="w-3.5 h-3.5 text-[#8b4513]" />
              <span>{shortcut}</span>
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-black font-cordel text-[#4a2e1b] leading-snug">
          {title}
        </h3>
      </div>

      {/* Option A : média réel si présent, sinon schéma SVG technique si défini, zéro cadre factice */}
      {card.media ? (
        <AppGuideMediaPlayer card={card} />
      ) : card.diagramId ? (
        <AfinadorDiagramSwitch diagramId={card.diagramId} locale={language} />
      ) : null}

      {/* Objectif & Contexte */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="rounded-xl bg-[#fdf6e7] border border-[#8b4513]/25 p-4 space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#8b4513]">
            <Target className="w-3.5 h-3.5" />
            <span>{t('appGuide.goalHeading')}</span>
          </p>
          <p className="text-xs sm:text-sm text-[#2c1d11] font-medium leading-relaxed">
            {goal}
          </p>
        </div>

        <div className="rounded-xl bg-[#faf3e3] border border-[#8b4513]/20 p-4 space-y-1.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6e370f]">
            {t('appGuide.contextHeading')}
          </p>
          <p className="text-xs sm:text-sm text-[#4a2e1b] leading-relaxed">
            {context}
          </p>
        </div>
      </div>

      {/* Étapes pas-à-pas numérotées */}
      <div className="space-y-2.5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#8b4513]">
          {t('appGuide.stepsHeading')}
        </p>
        <ol className="space-y-2.5">
          {steps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl bg-white border border-[#8b4513]/20 p-3.5 text-xs sm:text-sm text-[#2c1d11] leading-relaxed"
            >
              <span className="w-6 h-6 rounded-full bg-[#8b4513] text-[#fdf6e7] text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Encadré Astuce */}
      {tip && (
        <div className="rounded-xl bg-amber-50/95 border-2 border-amber-400/70 p-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
              {t('appGuide.tipHeading')}
            </p>
            <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">{tip}</p>
          </div>
        </div>
      )}
    </div>
  );
}
