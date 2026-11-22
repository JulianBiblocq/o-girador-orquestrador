import React, { useState, useEffect } from 'react';
import { ArrowLeft, Scale, ShieldCheck, FileText } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { LEGAL_VIEW_DATA } from './legal/LegalViewContent';

const TAB_ICONS = {
  mentions: <Scale className="w-5 h-5" />,
  cgu: <FileText className="w-5 h-5" />,
  privacy: <ShieldCheck className="w-5 h-5" />,
};

export default function LegalView({ onNavigateHome }) {
  const { language, switchLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('mentions');
  const isBr = language === 'pt-BR' || language === 'pt';
  const copy = isBr ? LEGAL_VIEW_DATA.br : LEGAL_VIEW_DATA.fr;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#fdf6e7] pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-2 text-gray-500 hover:text-[#8b4513] font-bold text-sm transition-colors w-max mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {copy.backLabel}
            </button>
            <h1 className="text-4xl md:text-5xl font-black font-cordel text-[#4a2e1b]">{copy.pageTitle}</h1>
            <p className="text-lg text-[#8b4513] mt-2">{copy.lastUpdated}</p>
          </div>

          <div className="inline-flex items-center border-2 border-[#4a2e1b] bg-[#f4e8cf] rounded-lg overflow-hidden shadow-sm self-start sm:self-end" role="group" aria-label="Langue / Idioma">
            <button
              type="button"
              onClick={() => switchLanguage('fr')}
              className={`px-3.5 py-1.5 text-xs font-extrabold tracking-wider transition-colors cursor-pointer ${
                !isBr ? 'bg-[#8b4513] text-[#fdf6e7]' : 'text-[#4a2e1b] hover:bg-[#ebd8b3]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('pt-BR')}
              className={`px-3.5 py-1.5 text-xs font-extrabold tracking-wider border-l-2 border-[#4a2e1b] transition-colors cursor-pointer ${
                isBr ? 'bg-[#8b4513] text-[#fdf6e7]' : 'text-[#4a2e1b] hover:bg-[#ebd8b3]'
              }`}
            >
              BR
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-64 shrink-0 bg-white rounded-2xl shadow-sm border border-[#e6d5c3] overflow-hidden sticky top-24">
            <div className="flex flex-col">
              {copy.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 py-4 font-bold text-sm transition-colors text-left border-b border-gray-100 last:border-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#fdf6e7] text-[#8b4513] border-l-4 border-l-[#8b4513]'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-l-transparent'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-[#8b4513]' : 'text-gray-400'}>{TAB_ICONS[tab.id]}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-[#e6d5c3] p-8 md:p-12">
            <div className="max-w-prose mx-auto text-gray-700 leading-relaxed space-y-6">
              {activeTab === 'mentions' && (
                <div className="animate-in fade-in duration-300">
                  <h2 className="text-3xl font-black text-[#4a2e1b] mb-8 font-cordel">{copy.mentions.heading}</h2>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{copy.mentions.editorTitle}</h3>
                  <p>{copy.mentions.editorLead}</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>{copy.mentions.publisherLabel}</strong> Julian Biblocq</li>
                    <li><strong>{copy.mentions.contactLabel}</strong> <a href="mailto:contact@o-girador.com" className="text-[#8b4513] hover:underline">contact@o-girador.com</a></li>
                    <li><strong>{copy.mentions.siteLabel}</strong> <a href="https://www.o-girador.com" className="text-[#8b4513] hover:underline">https://www.o-girador.com</a></li>
                  </ul>
                  <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{copy.mentions.hostTitle}</h3>
                  <p>{copy.mentions.hostBody}</p>
                </div>
              )}

              {activeTab === 'cgu' && (
                <div className="animate-in fade-in duration-300">
                  <h2 className="text-3xl font-black text-[#4a2e1b] mb-8 font-cordel">{copy.cgu.heading}</h2>
                  {copy.cgu.sections.map((sec, idx) => (
                    <div key={sec.title} className={idx > 0 ? 'mt-8' : ''}>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{sec.title}</h3>
                      <p>{sec.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'privacy' && (
                <div className="animate-in fade-in duration-300">
                  <h2 className="text-3xl font-black text-[#4a2e1b] mb-8 font-cordel">{copy.privacy.heading}</h2>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{copy.privacy.collectedTitle}</h3>
                  <p>{copy.privacy.collectedLead}</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    {copy.privacy.collectedItems.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{copy.privacy.purposeTitle}</h3>
                  <p>{copy.privacy.purposeBody}</p>
                  <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{copy.privacy.cookiesTitle}</h3>
                  <p>{copy.privacy.cookiesBody}</p>
                  <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{copy.privacy.rightsTitle}</h3>
                  <p>
                    {copy.privacy.rightsBody}{' '}
                    <a href="mailto:contact@o-girador.com" className="text-[#8b4513] hover:underline">contact@o-girador.com</a>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
