import React from 'react';
import { Lightbulb } from 'lucide-react';
import { resolveCarnetText } from '../../data/ecosystem/carnet/carnetRegistry.js';
import AfinadorDiagramSwitch from '../app-guides/diagrams/AfinadorDiagramSwitch.jsx';
import CarnetStepPhotoGallery from './CarnetStepPhotoGallery.jsx';

/**
 * Liste numérotée des étapes d'un article du Carnet (texte, schéma SVG, galerie photos & astuce).
 */
export default function CarnetArticleStepsList({ article, displayLocale }) {
  const steps = Array.isArray(article?.steps) ? article.steps : [];
  if (steps.length === 0) return null;

  return (
    <ol className="space-y-4">
      {steps.map((step, idx) => (
        <li key={step.id} className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-[#8b4513] text-[#fdf6e7] text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <h2 className="text-base sm:text-lg font-black font-cordel text-[#4a2e1b] leading-snug">
              {resolveCarnetText(step.title, article, displayLocale)}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#2c1d11] leading-relaxed">
            {resolveCarnetText(step.body, article, displayLocale)}
          </p>

          {step.diagramId && (
            <AfinadorDiagramSwitch
              diagramId={step.diagramId}
              locale={displayLocale}
              lugCount={step.diagramLugCount}
              compact
            />
          )}

          <CarnetStepPhotoGallery
            photos={step.photos}
            article={article}
            displayLocale={displayLocale}
          />

          {step.tip && (
            <div className="rounded-xl bg-amber-50/90 border border-amber-400/70 p-3.5 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-950 leading-relaxed">
                {resolveCarnetText(step.tip, article, displayLocale)}
              </p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
