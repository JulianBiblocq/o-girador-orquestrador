import React from 'react';
import { User, ArrowLeft } from 'lucide-react';
import { Github } from './ui/SocialIcons';
import { useLanguage } from '../hooks/useLanguage';

export default function CreatorSection({ onNavigateHome }) {
  const { t } = useLanguage();
  const projects = [
    {
      title: 'O Girador Sequenciador',
      category: 'Audio & Web Audio API',
      description: t('triptyque.sequenceur.description'),
      tech: ['React', 'Tone.js', 'Web Audio API', 'Cordel Theme'],
      link: 'https://github.com/julianbiblocq/o-girador',
      icon: '🥁',
    },
    {
      title: 'O Girador Organizador & Mostrador',
      category: 'ERP & Vitrine',
      description: t('triptyque.manager.description'),
      tech: ['React', 'Firebase', 'Tailwind CSS', 'TipTap'],
      link: 'https://github.com/JulianBiblocq/O-Girador-manager',
      icon: '📋',
    },
    {
      title: 'O Girador Cantador',
      category: 'Vocal & Toadas',
      description: t('triptyque.cantador.description'),
      tech: ['React', 'Web Audio API', 'Pitch Analysis', 'Firebase'],
      link: 'https://github.com/JulianBiblocq/o-girador-vocal-lab',
      icon: '🎤',
    },
    {
      title: 'O Girador Afinador',
      category: 'Acoustique & Batuque',
      description: t('triptyque.afinador.description'),
      tech: ['React', 'DSP', 'PWA', 'Firebase'],
      link: 'https://github.com/JulianBiblocq/o-girador-afinador',
      icon: '🎯',
    },
  ];

  return (
    <div className="min-h-screen paper-texture py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {onNavigateHome && (
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#8b4513] hover:text-[#4a2e1b] bg-[#f4e8cf] px-3.5 py-2 rounded-lg border border-[#8b4513]/30 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('creator.back')}</span>
          </button>
        )}

        <div className="bg-[#fdf6e7] xilo-border rounded-xl p-6 sm:p-10 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#8b4513] text-[#fdf6e7] flex items-center justify-center font-bold text-5xl shadow-xl shrink-0 border-4 border-[#4a2e1b]">
              🥁
            </div>
            <div className="space-y-3 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#8b4513] text-[#fdf6e7] text-xs font-bold uppercase tracking-wider rounded">
                <User className="w-3.5 h-3.5" />
                <span>{t('creator.badge')}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#4a2e1b] font-cordel">
                {t('creator.name')}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-[#8b4513]">
                {t('creator.tagline')}
              </p>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed max-w-2xl">
                {t('creator.bio')}
              </p>
              <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-3">
                <a
                  href="https://github.com/julianbiblocq"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 bg-[#4a2e1b] text-white text-xs font-bold rounded-md flex items-center gap-1.5 hover:bg-[#8b4513] transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#4a2e1b] font-cordel">
              {t('creator.title')}
            </h2>
            <p className="text-xs sm:text-sm text-[#8b4513]">{t('creator.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.title}
                className="bg-white/80 border-2 border-[#4a2e1b] p-6 rounded-xl shadow-md hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{proj.icon}</span>
                    <span className="text-[10px] uppercase font-bold bg-[#f4e8cf] text-[#8b4513] px-2.5 py-1 rounded border border-[#8b4513]/30">
                      {proj.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#4a2e1b] text-lg font-cordel mb-2">{proj.title}</h3>
                  <p className="text-xs text-gray-700 mb-4 leading-relaxed">{proj.description}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tech.map((tech) => (
                      <span key={tech} className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-mono border border-gray-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-[#8b4513] hover:text-[#4a2e1b] inline-flex items-center gap-1"
                  >
                    <span>{t('creator.repoLink')}</span> →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#f4e8cf] border-2 border-[#8b4513] p-6 sm:p-8 rounded-xl text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#8b4513] text-[#fdf6e7] flex items-center justify-center mx-auto text-xl font-bold">
            💛
          </div>
          <h3 className="text-xl font-bold text-[#4a2e1b] font-cordel">{t('creator.quoteTitle')}</h3>
          <p className="text-xs sm:text-sm text-[#8b4513] max-w-2xl mx-auto leading-relaxed">
            {t('creator.quoteBody')}
          </p>
        </div>
      </div>
    </div>
  );
}
