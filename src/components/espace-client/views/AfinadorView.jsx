import React from 'react';
import { ArrowLeft, ExternalLink, Compass, Disc, Radio, CheckCircle2 } from 'lucide-react';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { useLanguage } from '../../../hooks/useLanguage';
import { useGroupBatuqueTuningSummary } from '../../../hooks/useGroupBatuqueTuningSummary';
import {
  formatPitchHz,
  resolveAssociationUniverse,
} from '../../../utils/batuqueTuningSummary';

function formatSyncSummary(template, values) {
  return String(template || '')
    .replace('{bellLabel}', values.bellLabel)
    .replace('{bellHz}', values.bellHz)
    .replace('{count}', String(values.count))
    .replace('{targets}', values.targets);
}

export default function AfinadorView({ associationData, groupId, onBack }) {
  const { t } = useLanguage();
  const universeKey = resolveAssociationUniverse(associationData);
  const uniPrefix = `afinadorView.universes.${universeKey}`;
  const {
    diapasonHz,
    referenceBellHz,
    configuredSectionsCount,
    hasBatuqueTuning,
  } = useGroupBatuqueTuningSummary({ groupId, associationData });

  const formattedDiapason = formatPitchHz(diapasonHz);
  const bellLabel = t(`${uniPrefix}.bellLabel`);
  const targets = t('afinadorView.syncReadyTargets');

  const syncSummaryText = !hasBatuqueTuning
    ? null
    : referenceBellHz !== null && configuredSectionsCount > 0
      ? formatSyncSummary(t('afinadorView.syncSummaryWithBell'), {
          bellLabel,
          bellHz: formatPitchHz(referenceBellHz),
          count: configuredSectionsCount,
          targets,
        })
      : configuredSectionsCount > 0
        ? formatSyncSummary(t('afinadorView.syncSummarySectionsOnly'), {
            count: configuredSectionsCount,
            targets,
          })
        : formatSyncSummary(t('afinadorView.syncSummaryDiapasonOnly'), { targets });

  const handleLaunchAfinador = () => {
    launchCrossApp('afinador', {
      appKey: 'afinador',
      appLabel: t(`${uniPrefix}.appLabel`),
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1c2524] p-5 rounded-2xl border-2 border-[#0f766e]/70 shadow-lg dark:bg-[#101817] dark:border-teal-500/50">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded-xl border border-teal-700/40 transition-colors cursor-pointer"
            title={t('afinadorView.backTitle')}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <img
            src="/logos/afinador.png"
            alt="Afinador"
            className="w-12 h-12 object-contain drop-shadow-md shrink-0"
          />
          <div>
            <h3 className="font-cordel text-xl font-bold text-[#fdf6e7] flex flex-wrap items-center gap-2">
              <span>Afinador</span>
              <span className="text-xs px-2 py-0.5 rounded bg-[#0f766e]/70 text-amber-200 border border-teal-400/40 font-sans">
                {t(`${uniPrefix}.badge`)}
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-stone-900/80 text-teal-200 border border-teal-500/30 font-mono">
                {`${t('afinadorView.diapasonPrefix')} ${formattedDiapason} Hz`}
              </span>
            </h3>
            <p className="text-xs text-teal-100/85 mt-0.5">
              {t(`${uniPrefix}.subtitle`)}
            </p>
            {syncSummaryText && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-amber-200/95 bg-teal-950/60 border border-teal-500/30 rounded-lg px-2.5 py-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>{syncSummaryText}</span>
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleLaunchAfinador}
          className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-[#0f766e] to-[#9a3412] hover:from-[#115e59] hover:to-[#b43e18] text-white font-bold font-cordel text-sm rounded-xl border border-amber-300/50 shadow-md transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <span>{t('afinadorView.launchBtn')}</span>
          <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-85" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#fdf6e7] border-2 border-[#8b4513]/20 p-4 rounded-xl space-y-2 dark:bg-[#1c2524] dark:border-teal-700/40">
          <div className="flex items-center gap-2 text-[#0f766e] font-bold text-sm dark:text-teal-300">
            <Compass className="w-4 h-4 text-[#9a3412] dark:text-amber-300" />
            <span>{t(`${uniPrefix}.card1Title`)}</span>
          </div>
          <p className="text-xs text-[#4a2e1b] leading-relaxed dark:text-teal-50/85">
            {t(`${uniPrefix}.card1Body`)}
          </p>
        </div>

        <div className="bg-[#fdf6e7] border-2 border-[#8b4513]/20 p-4 rounded-xl space-y-2 dark:bg-[#1c2524] dark:border-teal-700/40">
          <div className="flex items-center gap-2 text-[#0f766e] font-bold text-sm dark:text-teal-300">
            <Disc className="w-4 h-4 text-[#0f766e] dark:text-teal-300" />
            <span>{t(`${uniPrefix}.card2Title`)}</span>
          </div>
          <p className="text-xs text-[#4a2e1b] leading-relaxed dark:text-teal-50/85">
            {t(`${uniPrefix}.card2Body`)}
          </p>
        </div>

        <div className="bg-[#fdf6e7] border-2 border-[#8b4513]/20 p-4 rounded-xl space-y-2 dark:bg-[#1c2524] dark:border-teal-700/40">
          <div className="flex items-center gap-2 text-[#0f766e] font-bold text-sm dark:text-teal-300">
            <Radio className="w-4 h-4 text-[#9a3412] dark:text-amber-300" />
            <span>{t(`${uniPrefix}.card3Title`)}</span>
          </div>
          <p className="text-xs text-[#4a2e1b] leading-relaxed dark:text-teal-50/85">
            {t(`${uniPrefix}.card3Body`)}
          </p>
        </div>
      </div>
    </div>
  );
}
