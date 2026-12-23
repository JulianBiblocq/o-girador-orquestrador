import React from 'react';
import { Wrench, BookOpen, Download, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Sections détaillées du lecteur public de lutherie (`LutheriePublicReaderModal`).
 */
export default function LutherieReaderSections({ recipe }) {
  const { t } = useLanguage();

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-6">
      {recipe.summaryParagraphs.length > 0 && (
        <div className="space-y-2 text-sm leading-relaxed text-[#2c1d11]">
          {recipe.summaryParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      )}

      {(recipe.materials.length > 0 || recipe.tools.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recipe.materials.length > 0 && (
            <div className="bg-white rounded-xl border border-[#e6d5c3] p-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#8b4513] mb-2">
                {t('publicCatalogue.materialsHeading')}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {recipe.materials.map((mat) => (
                  <span key={mat} className="px-2 py-0.5 rounded bg-amber-50 border border-[#e6d5c3] text-xs font-semibold">
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          )}
          {recipe.tools.length > 0 && (
            <div className="bg-white rounded-xl border border-[#e6d5c3] p-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#8b4513] mb-2 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" /> {t('publicCatalogue.toolsHeading')}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {recipe.tools.map((tool) => (
                  <span key={tool} className="px-2 py-0.5 rounded bg-amber-50 border border-[#e6d5c3] text-xs font-semibold">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {recipe.parts.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#4a2e1b]">
            {t('publicCatalogue.partsHeading')}
          </h3>
          {recipe.parts.map((part, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-[#e6d5c3] p-3.5">
              <div className="font-bold text-sm text-[#4a2e1b]">
                {part.name} {part.dimensions ? `(${part.dimensions})` : ''}
              </div>
              {part.paragraphs.map((p, i) => (
                <p key={i} className="text-xs text-[#2c1d11]/85 mt-1">{p}</p>
              ))}
            </div>
          ))}
        </div>
      )}

      {recipe.steps.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#4a2e1b]">
            {t('publicCatalogue.stepsHeading')}
          </h3>
          {recipe.steps.map((step, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-[#e6d5c3] p-4">
              <h4 className="font-bold text-sm text-[#8b4513] mb-1">
                {idx + 1}. {step.title}
              </h4>
              {step.paragraphs.map((p, i) => (
                <p key={i} className="text-sm text-[#2c1d11]/90 leading-relaxed mt-1">{p}</p>
              ))}
            </div>
          ))}
        </div>
      )}

      {recipe.lexique.length > 0 && (
        <div className="bg-white rounded-xl border border-[#e6d5c3] p-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-[#8b4513] mb-2 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> {t('publicCatalogue.lexiqueHeading')}
          </h3>
          <ul className="space-y-1 text-xs text-[#2c1d11]/90">
            {recipe.lexique.map((entry, idx) => (
              <li key={idx}>
                {entry.term ? <strong>{entry.term} : </strong> : null}
                {entry.definition}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(recipe.patronUrl || recipe.mediaUrl) && (
        <div className="flex flex-wrap gap-2">
          {recipe.patronUrl && (
            <a href={recipe.patronUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800">
              <Download className="w-3.5 h-3.5" /> {t('publicCatalogue.downloadPatternBtn')}
            </a>
          )}
          {recipe.mediaUrl && (
            <a href={recipe.mediaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-700 text-white text-xs font-bold hover:bg-amber-800">
              <ExternalLink className="w-3.5 h-3.5" /> {t('publicCatalogue.watchMediaBtn')}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
