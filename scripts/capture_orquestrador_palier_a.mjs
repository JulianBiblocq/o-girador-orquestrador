import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('E:/o-girador/o-girador-sequenciador/node_modules/playwright');

const OUT_DIR = 'E:/o-girador/audit-orquestrador';
const BASE_URL = 'http://127.0.0.1:5170';

const STRICT_FR_LEAK_RE = /\b(Écosystème|Équiper|Découvrir|Accès Pilote|Demander l'accès|Abonnez-vous|Restez dans la ronde|Haut de page|Mentions Légales|Univers Culturels|Se connecter|Mon Espace|Tester la démo|Aperçu Démo live|Votre collectif|Aucun avis publié|Ils utilisent|Chargement)\b|[ùûî]|\bà\b(?!s\b)/;

const IGNORE_TEXTS = new Set([
  'O GIRADOR',
  'Orquestrador',
  'Organizador',
  'Mostrador',
  'Sequenciador',
  'Cantador',
  'Afinador',
  'FR',
  'PT',
  'Maracatu de Baque Virado',
  'Batucada Festiva',
  'Samba-Reggae & Blocos Afro',
  'Samba & Escola de Samba',
  'Capoeira Regional & Angola',
  'O GIRADOR ORQUESTRADOR',
  'O Girador Organizador',
  'O Girador Mostrador',
  'O Girador Sequenciador',
  'O Girador Cantador',
  'O Girador Afinador',
  'Julian Biblocq',
  'contact@o-girador.com',
  'Responsive & SEO',
  'React + Firebase',
  'React + Tone.js',
]);

async function collectMetrics(page, label, checkFrenchLeaks = false) {
  const data = await page.evaluate(() => {
    const docEl = document.documentElement;
    const overflowPx = Math.max(0, docEl.scrollWidth - docEl.clientWidth);
    const texts = [];
    const seen = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG'].includes(parent.tagName)) continue;
      const st = window.getComputedStyle(parent);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
      if (parent.closest('.sr-only')) continue;
      const rect = parent.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      const txt = node.textContent.replace(/\s+/g, ' ').trim();
      if (txt.length >= 2 && !seen.has(txt)) {
        seen.add(txt);
        texts.push(txt);
      }
    }
    return {
      overflowPx,
      scrollWidth: docEl.scrollWidth,
      clientWidth: docEl.clientWidth,
      htmlLang: docEl.getAttribute('lang') || '',
      texts,
    };
  });

  const frenchLeaks = checkFrenchLeaks
    ? data.texts.filter((txt) => !IGNORE_TEXTS.has(txt) && STRICT_FR_LEAK_RE.test(txt))
    : [];

  return {
    label,
    overflowPx: data.overflowPx,
    scrollWidth: data.scrollWidth,
    clientWidth: data.clientWidth,
    htmlLang: data.htmlLang,
    frenchLeaks,
  };
}

async function setupContext(browser, viewport, lang = 'fr') {
  const context = await browser.newContext({ viewport, locale: lang === 'pt-BR' ? 'pt-BR' : 'fr-FR' });
  await context.addInitScript((targetLang) => {
    localStorage.setItem('ogirador_lang', targetLang);
  }, lang);
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));
  return { context, page, consoleErrors, pageErrors };
}

async function waitStable(page) {
  await page.waitForSelector('header', { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(1200);
}

async function launchBrowser() {
  const candidates = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ];
  for (const exe of candidates) {
    if (fs.existsSync(exe)) {
      console.log('Launching browser:', exe);
      return chromium.launch({ headless: true, executablePath: exe });
    }
  }
  return chromium.launch({ headless: true });
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await launchBrowser();
  const results = [];

  try {
    // 1a. FR Desktop
    {
      const { context, page, consoleErrors, pageErrors } = await setupContext(browser, { width: 1440, height: 900 }, 'fr');
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await waitStable(page);
      await page.screenshot({ path: path.join(OUT_DIR, '01a_orquestrador_fr_desktop.png'), fullPage: true });
      const metrics = await collectMetrics(page, '01a_orquestrador_fr_desktop', false);
      results.push({ ...metrics, consoleErrors, pageErrors });
      await context.close();
    }

    // 1b. FR Mobile
    {
      const { context, page, consoleErrors, pageErrors } = await setupContext(browser, { width: 390, height: 844 }, 'fr');
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await waitStable(page);
      await page.screenshot({ path: path.join(OUT_DIR, '01b_orquestrador_fr_mobile.png'), fullPage: true });
      const metrics = await collectMetrics(page, '01b_orquestrador_fr_mobile', false);
      results.push({ ...metrics, consoleErrors, pageErrors });
      await context.close();
    }

    // 2a. PT-BR Desktop (switch via UI [data-testid="lang-pt"])
    {
      const { context, page, consoleErrors, pageErrors } = await setupContext(browser, { width: 1440, height: 900 }, 'fr');
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await waitStable(page);
      await page.locator('[data-testid="lang-pt"] >> visible=true').first().click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT_DIR, '02a_orquestrador_pt_desktop.png'), fullPage: true });
      const metrics = await collectMetrics(page, '02a_orquestrador_pt_desktop', true);
      results.push({ ...metrics, consoleErrors, pageErrors });
      await context.close();
    }

    // 2b. PT-BR Mobile
    {
      const { context, page, consoleErrors, pageErrors } = await setupContext(browser, { width: 390, height: 844 }, 'fr');
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await waitStable(page);
      await page.locator('[data-testid="lang-pt"] >> visible=true').first().click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT_DIR, '02b_orquestrador_pt_mobile.png'), fullPage: true });
      const metrics = await collectMetrics(page, '02b_orquestrador_pt_mobile', true);
      results.push({ ...metrics, consoleErrors, pageErrors });
      await context.close();
    }

    // 3. Arrivée UTM Démo & Formulaire Pilote FR Desktop
    {
      const { context, page, consoleErrors, pageErrors } = await setupContext(browser, { width: 1440, height: 900 }, 'fr');
      await page.goto(`${BASE_URL}/?utm_source=demo&utm_medium=banner`, { waitUntil: 'domcontentloaded' });
      await waitStable(page);
      const bannerVisible = await page.locator('[data-testid="pilot-demo-banner"]').isVisible();
      await page.screenshot({ path: path.join(OUT_DIR, '03_arrivee_utm_demo_et_formulaire_pilote_fr.png'), fullPage: true });
      const metrics = await collectMetrics(page, '03_arrivee_utm_demo_et_formulaire_pilote_fr', false);
      results.push({ ...metrics, bannerVisible, consoleErrors, pageErrors });
      await context.close();
    }

    // 4. Formulaire Pilote PT Mobile
    {
      const { context, page, consoleErrors, pageErrors } = await setupContext(browser, { width: 390, height: 844 }, 'pt-BR');
      await page.goto(`${BASE_URL}/?utm_source=demo&utm_medium=banner`, { waitUntil: 'domcontentloaded' });
      await waitStable(page);
      await page.locator('#equiper-mon-groupe').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT_DIR, '04_formulaire_pilote_pt_mobile.png'), fullPage: false });
      const metrics = await collectMetrics(page, '04_formulaire_pilote_pt_mobile', true);
      results.push({ ...metrics, consoleErrors, pageErrors });
      await context.close();
    }
  } finally {
    await browser.close();
  }

  fs.writeFileSync(path.join(OUT_DIR, 'playwright-metrics.json'), JSON.stringify(results, null, 2));

  const htmlCards = results
    .map(
      (r) => `
      <article style="background:#fff;border:2px solid #8b4513;border-radius:12px;padding:16px;margin-bottom:24px;">
        <h2 style="margin:0 0 8px 0;color:#4a2e1b;font-size:18px;">${r.label}</h2>
        <p style="margin:0 0 12px 0;font-size:13px;color:#5c3a21;">
          lang: <strong>${r.htmlLang}</strong> |
          viewport: <strong>${r.clientWidth}px</strong> |
          scrollWidth: <strong>${r.scrollWidth}px</strong> |
          overflowPx: <strong>${r.overflowPx}</strong> |
          consoleErrors: <strong>${r.consoleErrors.length}</strong> |
          pageErrors: <strong>${r.pageErrors.length}</strong> |
          frenchLeaks: <strong>${r.frenchLeaks.length}</strong>
        </p>
        <img src="./${r.label}.png" alt="${r.label}" style="max-width:100%;height:auto;border:1px solid #d4b895;border-radius:8px;" />
      </article>`
    )
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Planche Audit Playwright — Orquestrador Palier A</title>
</head>
<body style="font-family:system-ui,sans-serif;background:#fdf6e7;color:#2c1d11;padding:24px;max-width:1400px;margin:0 auto;">
  <h1 style="color:#4a2e1b;margin-top:0;">Planche Audit Playwright — Orquestrador (Palier A)</h1>
  ${htmlCards}
</body>
</html>`;

  fs.writeFileSync(path.join(OUT_DIR, 'planche-orquestrador-palier-a.html'), html);
  console.log(JSON.stringify(results, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
