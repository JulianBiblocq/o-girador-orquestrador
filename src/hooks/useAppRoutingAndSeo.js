import { useCallback, useEffect, useState } from 'react';
import {
  applySeoHead,
  parseLutherieQueryParam,
  resolveSeoMetadata,
} from '../utils/seoHeadManager';
import { matchAppRoute, resolvePathForView } from '../utils/routeMatcher';
import { scrollToPilotAccess } from '../utils/pilotNavigation';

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
export function useAppRoutingAndSeo(locale, { showEcosystemGuides = false } = {}) {
  const [initialLutherieParam] = useState(() => parseLutherieQueryParam(window.location.search));
  const [route, setRoute] = useState(() =>
    matchAppRoute(window.location.pathname, window.location.hash, window.location.search)
  );
  const [activeLutherieRecipe, setActiveLutherieRecipe] = useState(null);

  const syncFromLocation = useCallback((shouldScrollOnAnchor = false) => {
    let matched = matchAppRoute(
      window.location.pathname,
      window.location.hash,
      window.location.search
    );
    if (matched.redirectToPath) {
      window.history.replaceState(null, '', matched.redirectToPath);
      matched = matchAppRoute(
        window.location.pathname,
        window.location.hash,
        window.location.search
      );
    }
    setRoute(matched);
    if (shouldScrollOnAnchor && matched.sectionHash) {
      scrollToSectionOrTop(matched.sectionHash, 80);
    }
  }, []);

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
      isKnownAppSlug: route.isKnownAppSlug,
      showEcosystemGuides,
      lutherieRecipe: activeLutherieRecipe,
      locale,
    });
    applySeoHead(meta);
  }, [route.view, route.appSlug, route.isKnownAppSlug, showEcosystemGuides, activeLutherieRecipe, locale]);

  const navigateToPath = useCallback(
    (target, { replace = false } = {}) => {
      const parsed = parseTargetUrl(target);
      const nextRoute = matchAppRoute(parsed.pathname, parsed.hash, parsed.search);
      const effectivePath = nextRoute.redirectToPath || parsed.fullPath;
      const finalParsed = parseTargetUrl(effectivePath);
      const finalRoute = matchAppRoute(finalParsed.pathname, finalParsed.hash, finalParsed.search);

      if (finalRoute.view !== 'catalogue-public') {
        setActiveLutherieRecipe(null);
      }

      const currentFullPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (effectivePath !== currentFullPath) {
        if (replace) {
          window.history.replaceState(null, '', effectivePath);
        } else {
          window.history.pushState(null, '', effectivePath);
        }
      }

      const changedView = finalRoute.view !== route.view;
      setRoute(finalRoute);
      scrollToSectionOrTop(finalRoute.sectionHash, changedView ? 90 : 20);
    },
    [route.view]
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

  return {
    route,
    activeView: route.view,
    appSlug: route.appSlug,
    isKnownAppSlug: route.isKnownAppSlug,
    sectionHash: route.sectionHash,
    initialLutherieParam,
    setActiveLutherieRecipe,
    navigateToPath,
    handleNavigate,
  };
}
