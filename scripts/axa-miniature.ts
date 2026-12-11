/**
 * Le miniature della pagina breve di AXA «Quando serve» (anteprima sul telefono):
 * per ogni momento con una figura, la sola figura della slide (`.ax-fig`), con il
 * passo AXA aperto; più la copertina del deck per «Questa è l'anteprima».
 * Il 04 e il 05 stanno nella slide «Cinque minuti»: sulla pagina breve sono HTML.
 * Uso: DECK_URL=<base dell'app, es. http://localhost:4321/experience-design-factory/axa-quando-serve/> npx tsx scripts/axa-miniature.ts
 * Scrive apps/axa-quando-serve/public/miniature/breve/. Si rifanno quando cambia una figura.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const L = (process.env.DECK_URL ?? '').replace(/\/?$/, '/');
if (!/^https?:\/\//.test(L)) throw new Error('DECK_URL mancante');
const OUT = 'apps/axa-quando-serve/public/miniature/breve';
mkdirSync(OUT, { recursive: true });
const FIGURE: [string, string][] = [['01', 'promessa'], ['02', 'promessa'], ['03', 'promessa'], ['06', 'prova'], ['07', 'mantenuta']];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1512, height: 860 }, deviceScaleFactor: 2 });
for (const [n, pagina] of FIGURE) {
  const id = `slide-m-${n}`;
  await p.goto(`${L}${pagina}/#${id}`, { waitUntil: 'load' });
  await p.waitForTimeout(3500);
  const fig = p.locator(`#${id} .ax-fig`).first();
  // Senza la nota «Esempio…»: sul telefono la dice il piede, una volta sola.
  await p.addStyleTag({ content: '.ax-fig-nota { display: none !important; }' });
  await p.waitForTimeout(300);
  await fig.screenshot({ path: `${OUT}/m-${n}.jpg`, type: 'jpeg', quality: 82 });
  console.log('ok', id);
}
const dp = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
await dp.goto(L, { waitUntil: 'load' });
await dp.waitForTimeout(3500);
await dp.screenshot({ path: `${OUT}/d-copertina.jpg`, type: 'jpeg', quality: 82 });
console.log('ok d-copertina');
await b.close();
