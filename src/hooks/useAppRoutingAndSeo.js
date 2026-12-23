import { useState, useEffect } from 'react';
import { applySeoHead, parseLutherieQueryParam, resolveSeoMetadata } from '../utils/seoHeadManager';
import { scrollToPilotAccess } from '../utils/pilotNavigation';

const HASH_CLEANUP_LIST = new Set([
  '#admin',
  '#espace-client',
  '#catalogue-public',
  '#tutos',
  '#a-propos',
  '#legal',
  '#inscription-gratuite',
]);

/**
 * Hook centralisant le routage hash, le deep-link `?lutherie=<doc|model>_<id>`
 * et la mise à jour dynamique du `<head>` SEO (`robots`, `title`, `description`, `canonical`).
 */
export function useAppRoutingAndSeo(locale) {
  const [initialLutherieParam] = useState(() => parseLutherieQueryParam(window.location.search));
  const [activeView, setActiveView] = useState(() => (parseLutherieQueryParam(window.location.search) ? 'catalogue-public' : 'home'));
  const [activeLutherieRecipe, setActiveLutherieRecipe] = useState(null);

  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash;
      const hasLutherieQuery = Boolean(parseLutherieQueryParam(window.location.search));
      if (window.location.pathname === '/admin' || hash.startsWith('#admin')) {
        setActiveView('admin');
      } else if (hash.startsWith('#espace-client')) {
        setActiveView('espace-client');
      } else if (hash.startsWith('#catalogue-public') || hasLutherieQuery) {
        setActiveView('catalogue-public');
      } else if (hash.startsWith('#tutos')) {
        setActiveView('tutos');
      } else if (hash.startsWith('#a-propos')) {
        setActiveView('a-propos');
      } else if (hash.startsWith('#legal')) {
        setActiveView('legal');
      } else if (hash.startsWith('#inscription-gratuite') || hash.startsWith('#equiper-mon-groupe')) {
        setActiveView('home');
        setTimeout(() => {
          document.getElementById('equiper-mon-groupe')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else if (!hash) {
        setActiveView('home');
      }
    };
    handleRoute();
    window.addEventListener('hashchange', handleRoute);
    return () => window.removeEventListener('hashchange', handleRoute);
  }, []);

  useEffect(() => {
    const meta = resolveSeoMetadata({ activeView, lutherieRecipe: activeLutherieRecipe, locale });
    applySeoHead(meta);
  }, [activeView, activeLutherieRecipe, locale]);

  const handleNavigate = (view) => {
    if (view === 'free-signup') {
      scrollToPilotAccess(activeView, setActiveView);
      return;
    }
    if (view !== 'catalogue-public') {
      setActiveLutherieRecipe(null);
      if (parseLutherieQueryParam(window.location.search)) {
        window.history.replaceState(null, '', window.location.pathname + window.location.hash);
      }
    }
    if (view !== 'admin' && window.location.pathname === '/admin') {
      window.history.replaceState(null, '', '/');
    }
    setActiveView(view);
    if (view === 'admin') window.location.hash = 'admin';
    else if (view === 'espace-client') window.location.hash = 'espace-client';
    else if (view === 'catalogue-public') window.location.hash = 'catalogue-public';
    else if (view === 'tutos') window.location.hash = 'tutos';
    else if (view === 'a-propos') window.location.hash = 'a-propos';
    else if (view === 'legal') window.location.hash = 'legal';
    else if (HASH_CLEANUP_LIST.has(window.location.hash)) window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    activeView,
    initialLutherieParam,
    setActiveLutherieRecipe,
    handleNavigate,
  };
}
