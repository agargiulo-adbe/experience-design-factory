/**
 * Le miniature della pagina breve di AXA «Quando serve» (anteprima sul telefono):
 * per ogni momento con una figura, la sola figura della slide (`.ax-fig`), con il
 * passo AXA aperto; più la copertina del deck per «Questa è l'anteprima».
 * Il 04 e il 05 stanno nella slide «Cinque minuti»: sulla pagina breve sono HTML.
 * Uso: DECK_URL=<base dell'app, es. http://localhost:4321/experience-design-factory/axa-quando-serve/> npx tsx scripts/axa-miniature.ts
 * Scrive apps/axa-quando-serve/public/miniature/breve/ in webp CON ALFA: la figura del
 * telefono (06) ha gli angoli tondi, e in jpg il fondo della slide restava ai lati come
 * un contorno bianco (owner, 11 dic 2026, visto su un iPhone). Si rifanno quando cambia una figura.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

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
  // Il passo AXA aperto: alcune figure (la chat del 01) mostrano metà del contenuto solo lì.
  await p.keyboard.press('ArrowDown');
  await p.waitForTimeout(1800);
  const fig = p.locator(`#${id} .ax-fig`).first();
  // Senza la nota «Esempio…»: sul telefono la dice il piede, una volta sola.
  // Fondo trasparente: via la carta della slide, resta solo la figura.
  await p.addStyleTag({ content: '.ax-fig-nota { display: none !important; } html, body, [data-deck], [data-slide], .ex-bg-paper { background: transparent !important; } .ex-bg-paper { display: none !important; }' });
  // Una figura senza fondo suo (la catena del 07) era scritta sulla carta della slide:
  // trasparente, il testo scuro finiva sul blu della pagina breve. Prende la carta come
  // scheda sua, con gli angoli tondi; quelle che hanno già una superficie restano così.
  await fig.evaluate((el) => {
    // Alta quanto il contenuto: nella slide la griglia la stira, e restava un vuoto sotto.
    Object.assign((el as HTMLElement).style, { height: 'auto', alignSelf: 'start' });
    const bg = getComputedStyle(el).backgroundColor;
    if (bg === 'transparent' || /rgba\(.*,\s*0\)$/.test(bg)) {
      Object.assign((el as HTMLElement).style, { background: '#ffffff', borderRadius: '18px', padding: '1.4rem 1.6rem' });
    }
  });
  await p.waitForTimeout(300);
  const png = await fig.screenshot({ omitBackground: true, type: 'png' });
  await sharp(png).webp({ quality: 82, alphaQuality: 90 }).toFile(`${OUT}/m-${n}.webp`);
  console.log('ok', id);
}
const dp = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
await dp.goto(L, { waitUntil: 'load' });
await dp.waitForTimeout(3500);
await dp.screenshot({ path: `${OUT}/d-copertina.jpg`, type: 'jpeg', quality: 82 });
console.log('ok d-copertina');
await b.close();
