/**
 * Helper pur de pré-rendu HTML sémantique dans `<div id="root">` et injection `<head>`
 * utilisé au build par `vite-plugins/staticRouteShellsPlugin.js`.
 */

import {
  buildHreflangTags,
  escapeHtmlAttr,
  escapeHtmlText,
  serializeJsonLdTag,
} from './staticRouteJsonLd.js';

export function renderCarnetArticleHtml(article, lang) {
  const title = escapeHtmlText(article.title?.[lang] || article.title?.fr || '');
  const subtitle = escapeHtmlText(article.subtitle?.[lang] || article.subtitle?.fr || '');
  const summary = escapeHtmlText(article.summary?.[lang] || article.summary?.fr || '');
  const warning = article.safetyWarning?.[lang]
    ? `<p><strong>${escapeHtmlText(article.safetyWarning[lang])}</strong></p>`
    : '';

  const stepsHtml = (article.steps || [])
    .map((step) => {
      const stTitle = escapeHtmlText(step.title?.[lang] || step.title?.fr || '');
      const stBody = escapeHtmlText(step.body?.[lang] || step.body?.fr || '');
      return `<li><h2>${stTitle}</h2><p>${stBody}</p></li>`;
    })
    .join('');

  return `<article><h1>${title}</h1><p>${subtitle}</p><p>${summary}</p>${warning}<ol>${stepsHtml}</ol></article>`;
}

export function renderCarnetIndexHtml({ title, description, articles, lang }) {
  const listItems = (articles || [])
    .filter((a) => a.seoVerified !== false)
    .map((a) => {
      const slug = lang === 'pt' ? a.slugs?.pt : a.slugs?.fr;
      const href = lang === 'pt' ? `/guides/pt/${slug}` : `/guides/${slug}`;
      const label = escapeHtmlText(a.title?.[lang] || a.title?.fr || '');
      const summary = escapeHtmlText(a.summary?.[lang] || a.summary?.fr || '');
      return `<li><h2><a href="${escapeHtmlAttr(href)}">${label}</a></h2><p>${summary}</p></li>`;
    })
    .join('');

  return `<article><h1>${escapeHtmlText(title)}</h1><p>${escapeHtmlText(description)}</p><ol>${listItems}</ol></article>`;
}

export function renderAppGuideHtml(guide, lang = 'fr') {
  if (!guide) return '';
  const title = escapeHtmlText(`O Girador ${guide.name}`);
  const tagline = escapeHtmlText(guide.tagline?.[lang] || '');
  const intro = escapeHtmlText(guide.intro?.[lang] || '');

  const polesHtml = (guide.platforms || [])
    .flatMap((pl) => pl.poles || [])
    .map((pole) => {
      const pTitle = escapeHtmlText(pole.title?.[lang] || '');
      const cardsHtml = (pole.cards || [])
        .map((card) => `<li><h3>${escapeHtmlText(card.title?.[lang] || '')}</h3><p>${escapeHtmlText(card.goal?.[lang] || '')}</p></li>`)
        .join('');
      return `<section><h2>${pTitle}</h2><ol>${cardsHtml}</ol></section>`;
    })
    .join('');

  const deepHtml = (guide.deepReferenceGroups || [])
    .map((group) => {
      const gTitle = escapeHtmlText(group.title?.[lang] || '');
      const items = (group.articles || [])
        .map((art) => {
          const aTitle = escapeHtmlText(art.title?.[lang] || art.title?.fr || '');
          const aSum = escapeHtmlText(art.summary?.[lang] || art.summary?.fr || '');
          const member = art.memberView?.summary?.[lang]
            ? `<p>${escapeHtmlText(art.memberView.summary[lang])}</p>`
            : '';
          const manager = art.managerView?.summary?.[lang]
            ? `<p>${escapeHtmlText(art.managerView.summary[lang])}</p>`
            : '';
          const link = art.slugs?.[lang]
            ? `<p><a href="${escapeHtmlAttr(lang === 'pt' ? `/guides/pt/${art.slugs.pt}` : `/guides/${art.slugs.fr}`)}">${aTitle}</a></p>`
            : '';
          return `<details><summary>${aTitle}</summary><p>${aSum}</p>${member}${manager}${link}</details>`;
        })
        .join('');
      return `<section><h2>${gTitle}</h2>${items}</section>`;
    })
    .join('');

  return `<article><h1>${title}</h1><p>${tagline}</p><p>${intro}</p>${polesHtml}${deepHtml}</article>`;
}

function upsertTag(html, regex, replacement) {
  if (regex.test(html)) return html.replace(regex, replacement);
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

export function renderStaticShellHtml(baseHtml, shell) {
  let html = baseHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${escapeHtmlAttr(shell.htmlLang || 'fr')}"`);
  html = upsertTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(shell.title)}</title>`);
  html = upsertTag(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeHtmlAttr(shell.description)}" />`);
  html = upsertTag(html, /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${escapeHtmlAttr(shell.robots || 'index, follow')}" />`);
  html = upsertTag(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escapeHtmlAttr(shell.canonicalUrl)}" />`);
  html = upsertTag(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtmlAttr(shell.title)}" />`);
  html = upsertTag(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeHtmlAttr(shell.description)}" />`);
  html = upsertTag(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeHtmlAttr(shell.canonicalUrl)}" />`);

  const extraHeadParts = [];
  if (Array.isArray(shell.alternates) && shell.alternates.length > 0) {
    extraHeadParts.push(buildHreflangTags(shell.alternates));
  }
  if (shell.jsonLd) {
    extraHeadParts.push(serializeJsonLdTag(shell.jsonLd));
  }
  if (extraHeadParts.length > 0) {
    html = html.replace('</head>', `    ${extraHeadParts.join('\n    ')}\n  </head>`);
  }
  if (shell.prerenderHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${shell.prerenderHtml}</div>`);
  }
  return html;
}
