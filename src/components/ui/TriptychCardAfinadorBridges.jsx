import React from 'react';
import { Link2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const BRIDGE_ITEMS = [
  { key: 'organizador', labelKey: 'triptyque.afinador.bridges.organizadorLabel', textKey: 'triptyque.afinador.bridges.organizadorText' },
  { key: 'sequenciador', labelKey: 'triptyque.afinador.bridges.sequenciadorLabel', textKey: 'triptyque.afinador.bridges.sequenciadorText' },
  { key: 'cantador', labelKey: 'triptyque.afinador.bridges.cantadorLabel', textKey: 'triptyque.afinador.bridges.cantadorText' },
];

export default function TriptychCardAfinadorBridges() {
  const { t } = useLanguage();

  return (
    <div className="mb-5 rounded-lg bg-teal-950/50 border border-teal-300/25 p-3 space-y-2 dark:bg-black/30 dark:border-teal-500/30">
      <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
        <Link2 className="w-3.5 h-3.5 shrink-0" />
        <span>{t('triptyque.afinador.bridgesTitle')}</span>
      </div>
      <div className="space-y-1.5 text-[11px] leading-snug text-teal-50/95">
        {BRIDGE_ITEMS.map((item) => (
          <div key={item.key}>
            <span className="font-extrabold text-amber-200 mr-1.5 font-mono">
              {t(item.labelKey)}
            </span>
            <span className="text-teal-50/90">{t(item.textKey)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
