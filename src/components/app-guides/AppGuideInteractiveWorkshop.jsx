import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage.js';
import {
  filterPoleCards,
  getReadyPlatforms,
} from '../../data/ecosystem/guides/index.js';
import AppGuideWorkshopPolesBar from './AppGuideWorkshopPolesBar.jsx';
import AppGuideWorkshopViews from './AppGuideWorkshopViews.jsx';

/**
 * Vue « Atelier Interactif » (Piste A + Option 1).
 * Orchestre la plateforme active (masquée si <= 1 prête), le pôle actif,
 * la recherche par mot-clé et la sélection de fiche desktop/mobile.
 */
export default function AppGuideInteractiveWorkshop({ guide }) {
  const { language } = useLanguage();
  const readyPlatforms = useMemo(() => getReadyPlatforms(guide), [guide]);

  const [activePlatformId, setActivePlatformId] = useState(() => readyPlatforms[0]?.id || 'desktop');
  const [activePoleId, setActivePoleId] = useState('');
  const [selectedCardId, setSelectedCardId] = useState('');
  const [mobileOpenId, setMobileOpenId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const firstPlatform = readyPlatforms[0];
    setActivePlatformId(firstPlatform?.id || 'desktop');
    const firstPole = firstPlatform?.poles?.[0];
    setActivePoleId(firstPole?.id || '');
    const firstCard = firstPole?.cards?.[0];
    setSelectedCardId(firstCard?.id || '');
    setMobileOpenId(firstCard?.id || '');
    setSearchQuery('');
  }, [guide?.slug, readyPlatforms]);

  const activePlatform = useMemo(
    () => readyPlatforms.find((p) => p.id === activePlatformId) || readyPlatforms[0] || null,
    [readyPlatforms, activePlatformId]
  );

  const poles = activePlatform?.poles || [];

  const activePole = useMemo(
    () => poles.find((p) => p.id === activePoleId) || poles[0] || null,
    [poles, activePoleId]
  );

  const filteredCards = useMemo(
    () => filterPoleCards(activePole?.cards || [], searchQuery, language),
    [activePole, searchQuery, language]
  );

  const selectedCard = useMemo(
    () => filteredCards.find((c) => c.id === selectedCardId) || filteredCards[0] || null,
    [filteredCards, selectedCardId]
  );

  // Règle Option 1 (Zéro Bloc Vide) : aucun rendu si aucune plateforme n'est prête
  if (readyPlatforms.length === 0 || !activePole) {
    return null;
  }

  const handleSelectPlatform = (platform) => {
    setActivePlatformId(platform.id);
    const nextPole = platform.poles?.[0];
    setActivePoleId(nextPole?.id || '');
    const nextCard = nextPole?.cards?.[0];
    setSelectedCardId(nextCard?.id || '');
    setMobileOpenId(nextCard?.id || '');
    setSearchQuery('');
  };

  const handleSelectPole = (pole) => {
    setActivePoleId(pole.id);
    const firstCard = pole.cards?.[0];
    setSelectedCardId(firstCard?.id || '');
    setMobileOpenId(firstCard?.id || '');
  };

  return (
    <section
      id="atelier-interactif"
      className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-8 space-y-6"
    >
      <AppGuideWorkshopPolesBar
        readyPlatforms={readyPlatforms}
        activePlatform={activePlatform}
        poles={poles}
        activePole={activePole}
        searchQuery={searchQuery}
        onSelectPlatform={handleSelectPlatform}
        onSelectPole={handleSelectPole}
        onSearchChange={setSearchQuery}
      />

      <AppGuideWorkshopViews
        filteredCards={filteredCards}
        selectedCard={selectedCard}
        mobileOpenId={mobileOpenId}
        onSelectCard={setSelectedCardId}
        onToggleMobileCard={setMobileOpenId}
        onResetFilter={() => setSearchQuery('')}
      />
    </section>
  );
}
