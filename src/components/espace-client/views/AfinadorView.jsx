import React from 'react';
import { ArrowLeft, ExternalLink, Compass, Disc, Radio } from 'lucide-react';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { useLanguage } from '../../../hooks/useLanguage';
import { sanitizePitchHz } from '../../../utils/pitchHzContract';

export default function AfinadorView({ associationData, onBack }) {
  const { language } = useLanguage();
  const isPt = language === 'pt-BR' || language === 'pt';
  const diapasonHz = sanitizePitchHz(associationData?.referencePitchHz);

  const handleLaunchAfinador = () => {
    launchCrossApp('afinador', {
      appKey: 'afinador',
      appLabel: isPt ? 'Afinador (Afinação do Batuque)' : 'Afinador (Accordage du Batuque)',
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1c2524] p-5 rounded-2xl border-2 border-[#0f766e]/70 shadow-lg">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded-xl border border-teal-700/40 transition-colors cursor-pointer"
            title={isPt ? 'Voltar ao painel' : 'Retour au tableau de bord'}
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
                {isPt ? 'Afinação & Identidade do Batuque' : 'Empreinte & Accordage du Batuque'}
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-stone-900/80 text-teal-200 border border-teal-500/30 font-mono">
                {isPt ? `Lá = ${diapasonHz} Hz` : `La = ${diapasonHz} Hz`}
              </span>
            </h3>
            <p className="text-xs text-teal-100/85 mt-0.5">
              {isPt
                ? 'Bancada acústica de campo conectada via SSO : diapasão do Mestre, coroa de tirantes e consonância do gonguê.'
                : 'Banc acoustique de terrain connecté via SSO : diapason du Mestre, couronne de tirants et consonance du gonguê.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLaunchAfinador}
          className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-[#0f766e] to-[#9a3412] hover:from-[#115e59] hover:to-[#b43e18] text-white font-bold font-cordel text-sm rounded-xl border border-amber-300/50 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{isPt ? 'Abrir no Afinador' : 'Ouvrir dans Afinador'}</span>
          <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-85" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#fdf6e7] border-2 border-[#8b4513]/20 p-4 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-[#0f766e] font-bold text-sm">
            <Compass className="w-4 h-4 text-[#9a3412]" />
            <span>{isPt ? 'Identidade & Diapasão do Mestre' : 'Empreinte & Diapason du Mestre'}</span>
          </div>
          <p className="text-xs text-[#4a2e1b] leading-relaxed">
            {isPt
              ? 'Sincroniza automaticamente os naipes da sua associação e protege as notas oficiais do batuque (edição reservada ao Mestre).'
              : 'Synchronise automatiquement les pupitres de votre association et protège les notes officielles du batuque (édition réservée au Mestre).'}
          </p>
        </div>

        <div className="bg-[#fdf6e7] border-2 border-[#8b4513]/20 p-4 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-[#0f766e] font-bold text-sm">
            <Disc className="w-4 h-4 text-[#0f766e]" />
            <span>{isPt ? 'Coroa de Tirantes & Peles' : 'Couronne de Tirants & Peaux'}</span>
          </div>
          <p className="text-xs text-[#4a2e1b] leading-relaxed">
            {isPt
              ? 'Giro guiado tirante por tirante nas cordas de alfaia ou parafusos de caixa, com leitura de pele batedeira e resposta.'
              : "Tour guidé tirant par tirant sur cordes d'alfaia ou tirants de caixa, avec lecture dédiée peau de frappe et peau de résonance."}
          </p>
        </div>

        <div className="bg-[#fdf6e7] border-2 border-[#8b4513]/20 p-4 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-[#0f766e] font-bold text-sm">
            <Radio className="w-4 h-4 text-[#9a3412]" />
            <span>{isPt ? 'Consonância Gonguê & Offline' : 'Consonance Gonguê & Hors-Ligne'}</span>
          </div>
          <p className="text-xs text-[#4a2e1b] leading-relaxed">
            {isPt
              ? 'Calibre os tambores em oitava, quarta ou quinta sobre o gonguê referência, mesmo em ensaios sem conexão de rede.'
              : 'Calibrez les fûts à l’octave, quarte ou quinte sur le gonguê étalon, même en répétition hors-ligne grâce au cache local PWA.'}
          </p>
        </div>
      </div>
    </div>
  );
}
