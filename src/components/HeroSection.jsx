import React, { useState, useEffect } from 'react';
import { PlayCircle, Sparkles, ArrowRight } from 'lucide-react';
import universData from '../data/univers.json';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';
import { launchCrossApp } from '../utils/crossAppAuth';
import { getEcosystemUrl, SAMAMBAIA_VITRINE_URL, ECOSYSTEM_APPS_REGISTRY } from '../constants/ecosystemUrls';
import { SHOW_AFINADOR, SHOW_DANCADOR } from '../constants/featureFlags';
import { fetchHeroMetrics } from '../services/cmsService';

export default function HeroSection({ activeUniverse, onNavigate, hubSettings = { showPricing: true, showTutorials: true } }) {
  const { t } = useLanguage();
  const universeObj = universData.universes.find(u => u.id === activeUniverse) || universData.universes[0];
  const { currentUser } = useAuth();
  const [cmsMetrics, setCmsMetrics] = useState(null);
  const [launchingApp, setLaunchingApp] = useState(null);

  const handleAppLaunch = async (e, url, appKey) => {
    e.preventDefault();
    if (launchingApp) return;
    setLaunchingApp(appKey);
    try {
      const label = ECOSYSTEM_APPS_REGISTRY[appKey]?.label || appKey;
      await launchCrossApp(url || appKey, { appKey, appLabel: label });
    } finally {
      setLaunchingApp(null);
    }
  };

  useEffect(() => {
    fetchHeroMetrics().then(m => { if (m) setCmsMetrics(m); });
  }, []);

  const getMetric = (key, fallbackKey) => {
    if (cmsMetrics && cmsMetrics[key]) return cmsMetrics[key];
    return t(fallbackKey).replace(/🥁|📋|🌟|👣|🎛️|🎤|🎯/g, '').trim();
  };

  const lgColsClass = SHOW_AFINADOR && SHOW_DANCADOR ? 'lg:grid-cols-7' : (SHOW_AFINADOR || SHOW_DANCADOR ? 'lg:grid-cols-6' : 'lg:grid-cols-5');

  return (
    <section className="relative overflow-hidden py-12 lg:py-16 paper-texture border-b-2 border-[#4a2e1b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl mx-auto space-y-6">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f4e8cf] border-2 border-[#8b4513] text-[#8b4513] text-xs font-extrabold uppercase tracking-widest shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#e67e22]" />
          <span>{t('hero.badge')} {universeObj.name}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-[#4a2e1b] tracking-tight font-cordel leading-tight">
          {t('hero.title')} <span className="text-[#8b4513]">{t('hero.titleHighlight')}</span>
        </h1>

        <p className="text-sm sm:text-base text-[#8b4513] font-medium max-w-3xl mx-auto leading-relaxed">
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#triptyque"
            className="px-6 py-3 bg-[#8b4513] text-[#fdf6e7] font-bold text-sm sm:text-base rounded-lg shadow-lg hover:bg-[#6e370f] transition-all flex items-center gap-2 border-2 border-[#4a2e1b]"
          >
            <span>{t('hero.exploreTriptyque')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {hubSettings?.showPricing && (
            <a
              href="#tarifs"
              className="px-6 py-3 bg-[#f4e8cf] text-[#4a2e1b] font-bold text-sm sm:text-base rounded-lg border-2 border-[#8b4513] hover:bg-[#ebd8b3] transition-all flex items-center gap-2 shadow-sm"
            >
              <span>{t('hero.discoverTarifs')}</span>
              <ArrowRight className="w-4 h-4 opacity-70" />
            </a>
          )}

          {hubSettings?.showTutorials && (
            <button
              onClick={() => onNavigate('tutos')}
              className="px-6 py-3 bg-white/60 text-[#8b4513] font-bold text-sm sm:text-base rounded-lg border-2 border-[#8b4513]/40 hover:bg-white hover:border-[#8b4513] transition-all flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <PlayCircle className="w-5 h-5 text-[#e67e22]" />
              <span>{t('hero.watchDemos')}</span>
              <ArrowRight className="w-4 h-4 opacity-70" />
            </button>
          )}
        </div>

        <div className={`grid grid-cols-2 sm:grid-cols-3 ${lgColsClass} gap-4 pt-6 max-w-6xl mx-auto`}>
          <a 
            href={getEcosystemUrl('organizador')} 
            onClick={(e) => handleAppLaunch(e, getEcosystemUrl('organizador'), "organizador")}
            className={`p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-start hover:bg-white transition-all hover:scale-105 cursor-pointer ${launchingApp === 'organizador' ? 'opacity-50 animate-pulse' : ''}`}
          >
            <img src="/logos/organizador.png" alt="Organizador" className="w-14 h-14 mb-3 object-contain drop-shadow-md" />
            <div className="text-xl font-black text-[#4a2e1b] font-cordel leading-tight">{getMetric('manager', 'hero.metrics.manager')}</div>
            <div className="text-xs text-gray-700 mt-2">{getMetric('managerSub', 'hero.metrics.managerSub')}</div>
          </a>
          <a 
            href={SAMAMBAIA_VITRINE_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            title={t('hero.metrics.vitrineLiveBadge') || 'Exemple live : Samambaia ↗'}
            className="group relative p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-between hover:bg-white transition-all hover:scale-105 cursor-pointer hover:shadow-md"
          >
            <div className="flex flex-col items-center">
              <img src="/logos/mostrador.png" alt="Mostrador" className="w-14 h-14 mb-3 object-contain drop-shadow-md rounded-full group-hover:scale-105 transition-transform" />
              <div className="text-xl font-black text-[#d2691e] font-cordel leading-tight">{getMetric('vitrine', 'hero.metrics.vitrine')}</div>
              <div className="text-xs text-gray-700 mt-2">{getMetric('vitrineSub', 'hero.metrics.vitrineSub')}</div>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#d2691e]/10 text-[#a04e14] border border-[#d2691e]/30 group-hover:bg-[#d2691e] group-hover:text-white transition-all shadow-xs">
              <span>{t('hero.metrics.vitrineLiveBadge') || 'Exemple live : Samambaia'}</span>
              <span className="text-[11px] font-mono leading-none">↗</span>
            </div>
          </a>
          <a 
            href={getEcosystemUrl('sequenciador')} 
            onClick={(e) => handleAppLaunch(e, getEcosystemUrl('sequenciador'), "sequenciador")}
            className={`p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-start hover:bg-white transition-all hover:scale-105 cursor-pointer ${launchingApp === 'sequenciador' ? 'opacity-50 animate-pulse' : ''}`}
          >
            <img src="/logos/sequenciador.png" alt="Sequenciador" className="w-14 h-14 mb-3 object-contain drop-shadow-md" />
            <div className="text-xl font-black text-[#18181b] font-cordel leading-tight">{getMetric('sequenceur', 'hero.metrics.sequenceur')}</div>
            <div className="text-xs text-gray-700 mt-2">{getMetric('sequenceurSub', 'hero.metrics.sequenceurSub')}</div>
          </a>
          <a href={getEcosystemUrl('cantador')} onClick={(e) => handleAppLaunch(e, getEcosystemUrl('cantador'), "cantador")} className={`p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-start hover:bg-white transition-all hover:scale-105 cursor-pointer ${launchingApp === 'cantador' ? 'opacity-50 animate-pulse' : ''}`}>
            <img src="/logos/cantador.png" alt="Cantador" className="w-14 h-14 mb-3 rounded-full object-cover drop-shadow-md border border-[#9a3412]/20" />
            <div className="text-xl font-black text-[#9a3412] font-cordel leading-tight">{getMetric('cantador', 'hero.metrics.cantador')}</div>
            <div className="text-xs text-gray-700 mt-2">{getMetric('cantadorSub', 'hero.metrics.cantadorSub')}</div>
          </a>
          {SHOW_AFINADOR && (
            <a href={getEcosystemUrl('afinador')} onClick={(e) => handleAppLaunch(e, getEcosystemUrl('afinador'), 'afinador')} title={getMetric('afinadorSub', 'hero.metrics.afinadorSub')} className={`p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-start hover:bg-white transition-all hover:scale-105 cursor-pointer ${launchingApp === 'afinador' ? 'opacity-50 animate-pulse' : ''}`}>
              <img src="/logos/afinador.png" alt="Afinador" className="w-14 h-14 mb-3 object-contain drop-shadow-md" />
              <div className="text-xl font-black text-[#0f766e] font-cordel leading-tight">{getMetric('afinador', 'hero.metrics.afinador')}</div>
              <div className="text-xs text-gray-700 mt-2">{getMetric('afinadorSub', 'hero.metrics.afinadorSub')}</div>
            </a>
          )}
          {SHOW_DANCADOR && (
            <a href={getEcosystemUrl('dancador')} onClick={(e) => handleAppLaunch(e, getEcosystemUrl('dancador'), 'dancador')} className={`p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-start hover:bg-white transition-all hover:scale-105 cursor-pointer ${launchingApp === 'dancador' ? 'opacity-50 animate-pulse' : ''}`}>
              <img src="/logos/dancador.png" alt="Dançador" className="w-14 h-14 mb-3 object-contain drop-shadow-md" />
              <div className="text-xl font-black text-[#991b1b] font-cordel leading-tight">{getMetric('dancador', 'hero.metrics.dancador')}</div>
              <div className="text-xs text-gray-700 mt-2">{getMetric('dancadorSub', 'hero.metrics.dancadorSub')}</div>
            </a>
          )}
          <a href={getEcosystemUrl('hub')} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/70 rounded-lg xilo-border text-center flex flex-col items-center justify-start hover:bg-white transition-all hover:scale-105 cursor-pointer">
            <img src="/logos/orquestrador.png" alt="Orquestrador" className="w-14 h-14 mb-3 object-contain drop-shadow-md rounded-full border border-[#8b4513]/20" />
            <div className="text-xl font-black text-[#8b4513] font-cordel leading-tight">{getMetric('terreiro', 'hero.metrics.terreiro')}</div>
            <div className="text-xs text-gray-700 mt-2">{getMetric('terreiroSub', 'hero.metrics.terreiroSub')}</div>
          </a>
        </div>

      </div>
    </section>
  );
}
