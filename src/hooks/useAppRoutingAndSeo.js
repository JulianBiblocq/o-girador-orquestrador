import { useCallback, useEffect, useRef, useState } from 'react';
import {
  applySeoHead,
  parseLutherieQueryParam,
  resolveSeoMetadata,
} from '../utils/seoHeadManager';
import { matchAppRoute, resolvePathForView } from '../utils/routeMatcher';
import { scrollToPilotAccess } from '../utils/pilotNavigation';
import {
  findCarnetArticleBySlug,
  resolveTwinCarnetPath,
  toBcp47CarnetLocale,
} from '../data/ecosystem/carnet/carnetRegistry';

function scrollToSectionOrTop(sectionHash, delayMs = 80) {
  if (typeof window === 'undefined') return;
  if (sectionHash && sectionHash.length > 1) {
    const anchorId = sectionHash.slice(1);
    setTimeout(() => {
      const targetEl = document.getElementById(anchorId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, delayMs);
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function parseTargetUrl(target) {
  const normalizedTarget = resolvePathForView(target);
  const url = new URL(normalizedTarget, window.location.origin);
  return {
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    fullPath: `${url.pathname}${url.search}${url.hash}`,
  };
}

/**
 * Hook centralisant le routage pathname History API, la rétrocompatibilité `#hash`,
 * le deep-link `?lutherie=<doc|model>_<id>` et la mise à jour dynamique du `<head>` SEO.
 */
export function useAppRoutingAndSeo(
  locale,
  { showEcosystemGuides = false, switchLanguage = null } = {}
) {
  const [initialLutherieParam] = useState(() => parseLutherieQueryParam(window.location.search));
  const [route, setRoute] = useState(() =>
    matchAppRoute(window.location.pathname, window.location.hash, window.location.search, { locale })
  );
  const [activeLutherieRecipe, setActiveLutherieRecipe] = useState(null);
  const lastLocaleRef = useRef(locale);
  const lastSyncedCarnetPathRef = useRef('');

  const syncFromLocation = useCallback((shouldScrollOnAnchor = false) => {
    let matched = matchAppRoute(
      window.location.pathname,
      window.location.hash,
      window.location.search,
      { locale }
    );
    if (matched.redirectToPath) {
      window.history.replaceState(null, '', matched.redirectToPath);
      matched = matchAppRoute(
        window.location.pathname,
        window.location.hash,
        window.location.search,
        { locale }
      );
    }
    setRoute(matched);
    if (shouldScrollOnAnchor && matched.sectionHash) {
      scrollToSectionOrTop(matched.sectionHash, 80);
    }
  }, [locale]);

  useEffect(() => {
    syncFromLocation(true);
    const onLocationChange = () => syncFromLocation(true);
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, [syncFromLocation]);

  useEffect(() => {
    const meta = resolveSeoMetadata({
      activeView: route.view,
      appSlug: route.appSlug,
      articleSlug: route.articleSlug,
      routeLocale: route.routeLocale,
      isKnownAppSlug: route.isKnownAppSlug,
      showEcosystemGuides,
      lutherieRecipe: activeLutherieRecipe,
      locale,
    });
    applySeoHead(meta);
  }, [
    route.view,
    route.appSlug,
    route.articleSlug,
    route.routeLocale,
    route.isKnownAppSlug,
    showEcosystemGuides,
    activeLutherieRecipe,
    locale,
  ]);

  const navigateToPath = useCallback(
    (target, { replace = false } = {}) => {
      const parsed = parseTargetUrl(target);
      const nextRoute = matchAppRoute(parsed.pathname, parsed.hash, parsed.search, { locale });
      const effectivePath = nextRoute.redirectToPath || parsed.fullPath;
      const finalParsed = parseTargetUrl(effectivePath);
      const finalRoute = matchAppRoute(finalParsed.pathname, finalParsed.hash, finalParsed.search, { locale });

      if (finalRoute.view !== 'catalogue-public') {
        setActiveLutherieRecipe(null);
      }

      const currentFullPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (effectivePath !== currentFullPath) {
        if (replace || Boolean(nextRoute.redirectToPath)) {
          window.history.replaceState(null, '', effectivePath);
        } else {
          window.history.pushState(null, '', effectivePath);
        }
      }

      const changedView = finalRoute.view !== route.view;
      setRoute(finalRoute);
      scrollToSectionOrTop(finalRoute.sectionHash, changedView ? 90 : 20);
    },
    [route.view, locale]
  );

  const handleNavigate = useCallback(
    (viewOrPath) => {
      if (viewOrPath === 'free-signup') {
        scrollToPilotAccess(route.view, navigateToPath);
        return;
      }
      navigateToPath(viewOrPath);
    },
    [route.view, navigateToPath]
  );

  // Synchronisation URL -> Langue à l'arrivée sur `/guides/pt/...` ou `/guides/...`
  useEffect(() => {
    const isCarnetRoute = route.view === 'carnet-index' || route.view === 'carnet-article';
    if (!isCarnetRoute || !route.routeLocale || !switchLanguage) {
      lastSyncedCarnetPathRef.current = '';
      return;
    }
    if (lastSyncedCarnetPathRef.current === route.canonicalPath) return;
    lastSyncedCarnetPathRef.current = route.canonicalPath;

    if (route.view === 'carnet-article') {
      const article = findCarnetArticleBySlug(route.articleSlug, route.routeLocale);
      if (article && !article.locales.includes(route.routeLocale)) return;
    }
    if (toBcp47CarnetLocale(locale) !== route.routeLocale) {
      lastLocaleRef.current = route.routeLocale;
      switchLanguage(route.routeLocale);
    }
  }, [route.view, route.canonicalPath, route.routeLocale, route.articleSlug, locale, switchLanguage]);

  // Synchronisation Langue -> URL quand l'utilisateur clique sur FR | PT dans le Header
  useEffect(() => {
    const prevLocale = lastLocaleRef.current;
    lastLocaleRef.current = locale;
    if (prevLocale === locale) return;
    const twinPath = resolveTwinCarnetPath(route, locale);
    if (twinPath && twinPath !== route.canonicalPath) {
      lastSyncedCarnetPathRef.current = twinPath;
      navigateToPath(twinPath);
    }
  }, [locale, route, navigateToPath]);

  return {
    route,
    activeView: route.view,
    appSlug: route.appSlug,
    articleSlug: route.articleSlug,
    routeLocale: route.routeLocale,
    isKnownAppSlug: route.isKnownAppSlug,
    sectionHash: route.sectionHash,
    initialLutherieParam,
    setActiveLutherieRecipe,
    navigateToPath,
    handleNavigate,
  };
}
