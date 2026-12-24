import React from 'react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { resolveCarnetText } from '../../data/ecosystem/carnet/carnetRegistry.js';

/**
 * Tableau comparatif / repères d'accordage (`examplesTable`) d'un article du Carnet.
 */
export default function CarnetExamplesTable({ table, article, displayLocale }) {
  const { t } = useLanguage();
  if (!table || !Array.isArray(table.rows) || table.rows.length === 0) return null;

  return (
    <section className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-6 space-y-3">
      <h2 className="text-lg sm:text-xl font-black font-cordel text-[#4a2e1b]">
        {resolveCarnetText(table.title, article, displayLocale)}
      </h2>
      {table.note && (
        <p className="text-xs sm:text-sm text-[#5c3a21] leading-relaxed">
          {resolveCarnetText(table.note, article, displayLocale)}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b-2 border-[#8b4513]/30 bg-[#fdf6e7] text-[#4a2e1b]">
              {Array.isArray(table.columns) && table.columns.length === 5 ? (
                table.columns.map((col, colIdx) => (
                  <th key={colIdx} className="py-2.5 px-3 font-black">
                    {resolveCarnetText(col, article, displayLocale)}
                  </th>
                ))
              ) : (
                <>
                  <th className="py-2.5 px-3 font-black">{t('carnet.tableInstrument')}</th>
                  <th className="py-2.5 px-3 font-black">{t('carnet.tableBatter')}</th>
                  <th className="py-2.5 px-3 font-black">{t('carnet.tableResonant')}</th>
                  <th className="py-2.5 px-3 font-black">{t('carnet.tableInterval')}</th>
                  <th className="py-2.5 px-3 font-black">{t('carnet.tableCharacter')}</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#8b4513]/15">
            {table.rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#fdf6e7]/60">
                <td className="py-2.5 px-3 font-bold text-[#4a2e1b]">
                  {resolveCarnetText(row.instrument, article, displayLocale)}
                </td>
                <td className="py-2.5 px-3 text-[#2c1d11]">
                  {resolveCarnetText(row.batterNote, article, displayLocale)}
                </td>
                <td className="py-2.5 px-3 text-[#2c1d11]">
                  {resolveCarnetText(row.resonantNote, article, displayLocale)}
                </td>
                <td className="py-2.5 px-3 font-semibold text-[#8b4513]">
                  {resolveCarnetText(row.interval, article, displayLocale)}
                </td>
                <td className="py-2.5 px-3 text-[#5c3a21]">
                  {resolveCarnetText(row.character, article, displayLocale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
