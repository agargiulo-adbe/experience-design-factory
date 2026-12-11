/**
 * La miniatura della pagina breve di AXA «Quando serve»: la copertina del deck, dentro il
 * portatile di «Questa è l'anteprima». Le figure dei momenti NON sono più miniature delle
 * slide (owner, 11 dic 2026: sul telefono si leggevano a 9px): sono HTML in breve.astro.
 * Uso: DECK_URL=<base dell'app, es. http://localhost:4321/experience-design-factory/axa-quando-serve/> npx tsx scripts/axa-miniature.ts
 * Scrive apps/axa-quando-serve/public/miniature/breve/d-copertina.jpg. Si rifà quando cambia la copertina.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const L = (process.env.DECK_URL ?? '').replace(/\/?$/, '/');
if (!/^https?:\/\//.test(L)) throw new Error('DECK_URL mancante');
const OUT = 'apps/axa-quando-serve/public/miniature/breve';
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const dp = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
await dp.goto(L, { waitUntil: 'load' });
await dp.waitForTimeout(3500);
await dp.screenshot({ path: `${OUT}/d-copertina.jpg`, type: 'jpeg', quality: 82 });
console.log('ok d-copertina');
await b.close();
