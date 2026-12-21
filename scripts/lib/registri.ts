/**
 * registri — i LETTORI comuni di `accounts` e `quadro`: i registri d'account, il Radar
 * (book, Goal Sheet, Patch, Panorama), la cache di Labrador, gli eventi, gli alias e le
 * aperture. Un lettore solo, perché due lettori degli stessi file divergono: il giorno che
 * uno impara un formato nuovo, l'altro continua a leggere quello vecchio senza dirlo.
 *
 * Legge all'import (è un modulo di dati, non di funzioni) e NON scrive niente: le scritture
 * — `--decidi`, `--deposita`, il salvataggio del quadro — restano negli script che le fanno.
 * Estratto da `accounts.ts` il 21 dic 2026 a uscita identica byte per byte.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

export const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
export const DOCS = join(ROOT, 'docs');
// ACCOUNTS_RADAR_DIR solo per le prove: punta a una COPIA del Radar, così --decidi e
// --deposita si provano senza scrivere nel registro vero (20 dic 2026).
export const RADAR = process.env.ACCOUNTS_RADAR_DIR || join(DOCS, 'Adobe/Radar');


/* I documenti della Factory stanno in piano in docs/; le cartelle sono gli account, meno i
   depositi di materiale. `Adobe` (senza «Material») È un account: ci sta il lavoro non
   legato a un cliente, e va nella vista d'insieme come tutti gli altri. */
export const DEPOSITI = new Set(['superpowers', 'Adobe Material', 'Factory', 'Claude']);

export const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];

/** Accetta «12 ott 2026» e «2026-10-12»: nel registro le date sono in chiaro. */
export const data = (s: string): Date | undefined => {
  const iso = s.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return new Date(+iso[1], +iso[2] - 1, +iso[3]);
  const it = s.match(/(\d{1,2})\s+([a-zà]{3})\w*\s+(\d{4})/i);
  if (it) {
    const m = MESI.indexOf(it[2].toLowerCase().slice(0, 3));
    if (m >= 0) return new Date(+it[3], m, +it[1]);
  }
  return undefined;
};

export const oggi = new Date();
export const giorni = (d: Date): number => Math.floor((+oggi - +d) / 86_400_000);
/** ⚠️ NON si usa `toISOString()`: le date nascono come mezzanotte LOCALE e in UTC
    diventano il giorno prima (CEST = +2), quindi ogni scadenza veniva stampata con un
    giorno di anticipo — una chiusura del 21 si leggeva 20. Un errore di un
    giorno su una data di chiusura è esattamente il genere di cosa che fa perdere una
    scadenza. Qui si formatta dai componenti locali. */
export const iso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const taglia = (s: string, n: number): string => (s.length > n ? s.slice(0, n - 1) + '…' : s);
export const norm = (s: string): string =>
  s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const soldi = (n: number): string =>
  n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${Math.round(n)}`;
/** «$11.2M», «$267.4K» → numero */
export const importo = (s: string): number => {
  const m = s.match(/\$?\s*([\d.,]+)\s*([KM])?/i);
  if (!m) return 0;
  const v = parseFloat(m[1].replace(/,/g, ''));
  const u = m[2]?.toUpperCase();
  return u === 'M' ? v * 1e6 : u === 'K' ? v * 1e3 : v;
};

/** Raggruppa righe in paragrafi: una riga a indentazione zero apre, le righe indentate
    continuano. Serve perché un elenco scritto a mano va a capo dove capita. */
export const paragrafi = (righe: string[]): string[] => {
  const out: string[] = [];
  for (const r of righe) {
    if (!r.trim() || /^#{1,6}\s/.test(r.trim())) { continue; }
    if (/^\s{2,}\S/.test(r) && out.length) out[out.length - 1] += ' ' + r.trim();
    else out.push(r.trim());
  }
  return out;
};

/* ── i registri di account ──────────────────────────────────────────────────────── */
export interface Caso { nome: string; palla?: string; dal?: Date; passo?: string; scadenza?: Date; chiuso?: Date }
/* contatti/tuoi: il grafo dei contatti vive nella sezione «Chi è chi» del registro, e lo
   ricava `/account-open` dalla posta (regola e limiti misurati in docs/CLAUDE.md). Qui si
   LEGGE soltanto — a costo zero — per sapere a quali account manca il contatto: senza un
   contatto noto un'apertura non si costruisce, e questo è l'unico modo di accorgersene
   senza aprirli tutti a mano. */
/** Una riga del grafo. `verdetto` manca quando il grafo è nel formato vecchio (prosa senza
    verdetto): non è un errore ed è diverso da «nessun contatto», ma un'apertura non può
    dichiarare «scrivi tu» su una riga che non lo dice. */
export interface Contatto { funzione: string; nome: string; ultimo?: Date; tema?: string; verdetto?: 'tu' | 'ae'; motivo?: string; daRifare?: boolean }
export interface Conto {
  cliente: string; aggiornato?: Date; senzaRegistro?: boolean; casi: Caso[]; illeggibile?: string;
  dominio?: string; grafo?: Date; contatti: Contatto[];
}

export const conti: Conto[] = [];
for (const cliente of readdirSync(DOCS).sort()) {
  const dir = join(DOCS, cliente);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) continue;
  if (cliente.startsWith('.') || DEPOSITI.has(cliente)) continue;

  const registro = join(dir, 'ACCOUNT.md');
  if (!existsSync(registro)) { conti.push({ cliente, senzaRegistro: true, casi: [], contatti: [] }); continue; }

  const righe = readFileSync(registro, 'utf8').split('\n');
  const conto: Conto = { cliente, casi: [], contatti: [] };

  for (const r of righe.slice(0, 12)) {
    const a = r.match(/aggiornato\s+(.+?)\s*$/i);
    if (a && !conto.aggiornato) { conto.aggiornato = data(a[1]); break; }
  }
  if (!conto.aggiornato) conto.illeggibile = 'manca il campo «aggiornato» nell\'intestazione';

  let corrente: Caso | undefined;
  let inChiEChi = false;
  const righeChiEChi: string[] = [];
  for (const r of righe) {
    const caso = r.match(/^##\s*Caso\s*[·:]\s*(.+?)\s*$/i);
    if (caso) { corrente = { nome: caso[1] }; conto.casi.push(corrente); inChiEChi = false; continue; }
    if (r.startsWith('## ')) { corrente = undefined; inChiEChi = /^##\s*Chi\s+è\s+chi/i.test(r); continue; }
    if (inChiEChi) {
      const dom = r.match(/^Dominio:\s*([^\s·]+)/i);
      if (dom) {
        conto.dominio = dom[1];
        const g = r.match(/grafo aggiornato\s+(.+?)\s*$/i);
        if (g) conto.grafo = data(g[1]);
        continue;
      }
      righeChiEChi.push(r);
      continue;
    }
    if (!corrente) continue;

    const chiuso = r.match(/Dove siamo\s*[—-]\s*chiuso il\s+(.+?)\s*$/i);
    if (chiuso) { corrente.chiuso = data(chiuso[1]); continue; }
    const palla = r.match(/^Palla a\s*[—-]\s*(.+?)\s*$/i);
    if (palla) {
      const [chi, da] = palla[1].split(/\s*·\s*dal\s+/i);
      corrente.palla = chi.trim();
      if (da) corrente.dal = data(da);
      continue;
    }
    const passo = r.match(/^Prossimo passo\s*[—-]\s*(.+?)\s*$/i);
    if (passo) {
      corrente.passo = passo[1];
      const entro = passo[1].match(/entro\s+(.+?)\s*$/i);
      if (entro) corrente.scadenza = data(entro[1]);
    }
  }

  /* I contatti si leggono a PARAGRAFI, non a righe: un bullet che va a capo tiene la data
     sulla riga di continuazione, e tre formati diversi convivono nei registri scritti prima
     di questa regola. Si legge in modo strutturato **solo** il formato corrente; gli altri
     si contano e si marcano «da rifare», perché indovinare quale metà di «X — Y» sia il
     nome è esattamente il genere di scorciatoia che mette la persona sbagliata in
     un'apertura. */
  for (const par of paragrafi(righeChiEChi)) {
    if (!/·\s*ultimo scambio\s/i.test(par)) continue;
    const corpo = par.replace(/^[-*]\s+/, '');
    const campi = corpo.split(/\s+·\s+/);
    const iUlt = campi.findIndex((x) => /^ultimo scambio\s/i.test(x));
    const ultimo = iUlt >= 0 ? data(campi[iUlt].replace(/^ultimo scambio\s+/i, '')) : undefined;
    const coda = campi.slice(iUlt + 1).join(' · ');
    const verdetto = /scrivi tu/i.test(coda) ? 'tu' as const : /passa dall'AE/i.test(coda) ? 'ae' as const : undefined;
    if (iUlt >= 3 && verdetto) {
      conto.contatti.push({
        funzione: campi[0] ?? '', nome: campi[1] ?? '', ultimo,
        tema: campi[iUlt + 1], verdetto,
        motivo: coda.split(/\s+—\s+/).slice(1).join(' — ') || undefined,
      });
    } else {
      conto.contatti.push({ funzione: '', nome: '', ultimo, daRifare: true });
    }
  }
  conti.push(conto);
}

/* ── il Radar ─────────────────────────────────────────────────────────────────── */
export interface Rinnovo { account: string; prodotto: string; quando: Date; rbob: number; rischio: string; eleggibile?: boolean }
export interface Opportunita { account: string; nome: string; prodotto: string; stage: string; valore: number; chiude: Date; eleggibile?: boolean }
export interface Salute { account: string; solution: string; stato: string; ragione: string }
export const radar = {
  presente: existsSync(RADAR),
  snapshot: undefined as Date | undefined,
  book: [] as { account: string; arr: number }[],
  rinnovi: [] as Rinnovo[],
  opportunita: [] as Opportunita[],
  salute: [] as Salute[],
  posseduti: new Map<string, Set<string>>(),
  eleggibili: [] as string[],
  tetti: new Map<string, number>(),          // norm(prodotto) → % massima della quota (sezione «Tetti» del Goal Sheet)
  goalProvvisorio: false,
  fineQuarter: undefined as Date | undefined,
  /* FY27: la patch. norm(account del book) → FLM; `miaFlm` è la riga «FLM della mia patch».
     Un account fuori dalla mia patch NON conta più per il piano, anche se il prodotto è
     eleggibile: i suoi casi aperti sono un passaggio di consegne, non attainment. */
  patch: new Map<string, { gruppo: string; flm: string; nota: string }>(),
  miaFlm: undefined as string | undefined,
  /* Una patch scoperta che copri tu finché non arriva il suo PSS: i suoi account contano come
     tuoi, ma si marcano «ad interim», perché il giorno dell'arrivo diventano passaggi. */
  interim: new Set<string>(),
  gruppiMiaPatch: [] as { gruppo: string; ae: string; pyOpen: number; rbob: number }[],
  avvisi: [] as string[],
};

export const piuRecente = (dir: string, re: RegExp): string | undefined => {
  if (!existsSync(dir)) return undefined;
  const f = readdirSync(dir).filter((x) => re.test(x)).sort();
  return f.length ? join(dir, f[f.length - 1]) : undefined;
};

export const nellaMiaPatch = (account: string): boolean => {
  if (!radar.miaFlm || !radar.patch.size) return true;     // niente patch dichiarata: vale il book
  const p = radar.patch.get(norm(account));
  return !p || p.flm === radar.miaFlm || radar.interim.has(p.flm); // un account non abbinato non si esclude a caso
};
export const conta = (account: string, prodotto: string): boolean =>
  radar.eleggibili.includes(norm(prodotto)) && nellaMiaPatch(account);

if (radar.presente) {
  const MAPPA = join(RADAR, 'Mappa_Account');

  // Anagrafica: la tabella P0 è il book, e l'intestazione porta la data di estrazione
  const anag = join(MAPPA, 'Anagrafica_account.md');
  if (existsSync(anag)) {
    const s = readFileSync(anag, 'utf8');
    const testa = s.slice(0, 800);
    radar.snapshot = data(testa.match(/aggiornati al\s+(\S+)/)?.[1] ?? testa.match(/PanoAI il\s+(\S+)/)?.[1] ?? '');
    const i0 = s.indexOf('## Elenco account');
    const i1 = s.indexOf('## P1');
    if (i0 >= 0) {
      for (const r of s.slice(i0, i1 > i0 ? i1 : undefined).split('\n')) {
        const c = r.split('|').map((x) => x.trim());
        if (c.length < 4 || !c[1] || c[1] === 'Account' || /^-+$/.test(c[1])) continue;
        radar.book.push({ account: c[1], arr: importo(c[2]) });
      }
    }
    if (!radar.book.length) radar.avvisi.push('Anagrafica_account.md c\'è ma la tabella del book non si legge');

    /* P2: che cosa ogni account POSSIEDE — serve alla mappa del cross-sell.
       ⚠️ Il file ha DUE blocchi P2 con formati diversi, e leggerne uno solo lascia
       nove account con la casella «ha» vuota pur avendo milioni di ARR (visto su
       Amplifon): uno **aggregato** `Account;Solution;ARR;…` (23 account) e uno
       **per SKU** `Account; Prodotto (SIGLA); Edition; ARR;…` (9). Quindi l'ARR non
       sta a un indice fisso: si cerca la prima colonna numerica dopo il prodotto. */
    const j0 = s.indexOf('## P2 Prodotti');
    if (j0 >= 0) {
      for (const r of s.slice(j0).split('\n')) {
        const c = r.split(';').map((x) => x.trim());
        if (c.length < 4 || !c[0] || c[0] === 'Account' || c[0].startsWith('#') || c[0].startsWith('|')) continue;
        if (!c[1] || /^Product/i.test(c[1])) continue;
        const arr = c.slice(2).findIndex((x) => /^[\d][\d.,]*$/.test(x));
        if (arr < 0) continue;                       // nessuna colonna numerica: non è una riga di prodotto
        const set = radar.posseduti.get(c[0]) ?? new Set<string>();
        set.add(norm(c[1]));                         // il nome come scritto
        const sigla = c[1].match(/\(([^)]+)\)/);     // …e la sigla fra parentesi, che è la chiave vera
        if (sigla) set.add(norm(sigla[1]));
        radar.posseduti.set(c[0], set);
      }
    }
  } else radar.avvisi.push('manca Mappa_Account/Anagrafica_account.md: niente book, niente copertura');

  // Goal Sheet: quali prodotti contano per il piano, e quando chiude il quarter
  const goal = piuRecente(MAPPA, /^Goal_Sheet_FY\d+\.md$/);
  if (goal) {
    const s = readFileSync(goal, 'utf8');
    const i0 = s.indexOf('## Prodotti eleggibili');
    const i1 = s.indexOf('## Prodotti NON');
    if (i0 >= 0 && i1 > i0) {
      const corpo = s.slice(s.indexOf('\n', i0), i1).replace(/\n/g, ' ');
      radar.eleggibili = corpo.split(';').map((x) => norm(x)).filter((x) => x.length > 1);
    }
    radar.goalProvvisorio = /PROVVISORIO/.test(s.slice(0, 200));
    const t0 = s.indexOf('## Tetti');
    if (t0 >= 0) for (const r of s.slice(t0).split('\n').slice(1)) {
      if (r.startsWith('## ')) break;
      const m = r.match(/^-\s*([^:]+):\s*(\d+)%/);
      if (m) radar.tetti.set(norm(m[1]), +m[2]);
    }
    /* Il quarter che chiude: il PRIMO fra quelli dichiarati («Q1 al AAAA-MM-GG») che è ancora
       davanti. Con una sola data («chiude il») il conto andava in negativo dal giorno dopo,
       ed è così che il 20 dic 2026 la testata diceva «il quarter chiude fra -23 gg». */
    const quarter = [...s.matchAll(/Q\d\s+al\s+(\d{4}-\d{2}-\d{2})/g)]
      .map((m) => data(m[1])).filter((d): d is Date => !!d).sort((a, b) => +a - +b);
    radar.fineQuarter = quarter.find((d) => giorni(d) <= 0) ?? data(s.match(/chiude il\s+(\S+)/)?.[1] ?? '');
  } else radar.avvisi.push('manca Goal_Sheet_FY*.md: i rinnovi non si possono pesare sul piano');

  // Patch FY27: chi copre che cosa. Si legge prima di Panorama, perché pesa l'eleggibilità.
  const patch = piuRecente(MAPPA, /^Patch_FY\d+\.md$/);
  if (patch) {
    const s = readFileSync(patch, 'utf8');
    radar.miaFlm = s.match(/^FLM della mia patch:\s*(.+)$/m)?.[1].trim();
    for (const m of s.matchAll(/^Patch in copertura ad interim:\s*([^—\n]+)/gm)) radar.interim.add(m[1].trim());
    const b0 = s.indexOf('## Il book FY26 nelle patch');
    if (b0 >= 0) for (const r of s.slice(b0).split('\n').slice(1)) {
      if (r.startsWith('## ')) break;
      const c = r.split('|').map((x) => x.trim());
      if (c.length < 5 || !c[1] || c[1] === 'Account del book' || /^-+$/.test(c[1])) continue;
      radar.patch.set(norm(c[1]), { gruppo: c[2], flm: c[3], nota: c[4] ?? '' });
    }
    // i gruppi della mia patch: la sezione «## <FLM> · …»
    if (radar.miaFlm) {
      const g0 = s.indexOf(`## ${radar.miaFlm} ·`);
      if (g0 >= 0) for (const r of s.slice(g0).split('\n').slice(1)) {
        if (r.startsWith('## ')) break;
        const c = r.split('|').map((x) => x.trim());
        if (c.length < 10 || c[1] === 'Gruppo' || /^-+$/.test(c[1])) continue;
        const k = (x: string) => (parseFloat(x.replace(/\./g, '').replace(',', '.')) || 0) * 1000;
        radar.gruppiMiaPatch.push({ gruppo: c[1], ae: c[3], pyOpen: k(c[8]), rbob: k(c[9]) });
      }
    }
  }

  // Panorama: P3 sono i rinnovi, in blocchi `;`-separati, uno per trimestre
  const pano = piuRecente(MAPPA, /^Panorama_\d{8}\.md$/);
  if (pano) {
    const s = readFileSync(pano, 'utf8');
    const i0 = s.indexOf('## P3');
    const i1 = s.indexOf('## P4');
    const p3 = i0 >= 0 ? s.slice(i0, i1 > i0 ? i1 : undefined) : '';
    for (const r of p3.split('\n')) {
      const c = r.split(';').map((x) => x.trim());
      if (c.length < 7 || c[0] === 'Account' || !c[2]) continue;
      const quando = data(c[2]);
      if (!quando) continue;
      const rin: Rinnovo = { account: c[0], prodotto: c[1], quando, rbob: parseFloat(c[4]) || 0, rischio: c[6] };
      if (radar.eleggibili.length) rin.eleggibile = conta(rin.account, rin.prodotto);
      radar.rinnovi.push(rin);
    }
    if (!radar.rinnovi.length) radar.avvisi.push('Panorama c\'è ma le righe P3 non si leggono');

    // P4: le opportunità aperte. Sono segnali GIÀ qualificati — una trattativa con una
    // data esiste, non va inventata — e per questo entrano nel giro del mattino.
    const q0 = s.indexOf('## P4');
    const q1 = s.indexOf('## P5');
    if (q0 >= 0) {
      for (const r of s.slice(q0, q1 > q0 ? q1 : undefined).split('\n')) {
        const c = r.split(';').map((x) => x.trim());
        if (c.length < 6 || !c[0] || c[0] === 'Account' || /Opportunity name/.test(r)) continue;
        const chiude = data(c[5] ?? '');
        if (!chiude) continue;
        const o: Opportunita = {
          account: c[0], nome: c[1] ?? '', prodotto: c[2] ?? '', stage: c[3] ?? '',
          valore: parseFloat((c[4] ?? '').replace(/,/g, '')) || 0, chiude,
        };
        if (radar.eleggibili.length) o.eleggibile = conta(o.account, o.prodotto);
        radar.opportunita.push(o);
      }
    }

    // P5: salute e rischi, con la RAGIONE dichiarata — è quella che rende la riga utile
    const h0 = s.indexOf('## P5');
    const h1 = s.indexOf('## P6');
    if (h0 >= 0) {
      for (const r of s.slice(h0, h1 > h0 ? h1 : undefined).split('\n')) {
        const c = r.split(';').map((x) => x.trim());
        if (c.length < 5 || !c[0] || c[0] === 'Account' || /Current health/.test(r)) continue;
        if (!/^(Yellow|Red)$/i.test(c[2] ?? '')) continue;
        radar.salute.push({ account: c[0], solution: c[1], stato: c[2], ragione: c[4] ?? '' });
      }
    }
  } else radar.avvisi.push('manca Panorama_AAAAMMGG.md: niente rinnovi');
}

/* ── la cache di Labrador ──────────────────────────────────────────────────────
   `Radar/Labrador/<account del book>_AAAAMMGG-<tipo>.md`, una risposta grezza per file.
   Qui si legge solo l'ETÀ: il contenuto è testo di un agente, e un parser su un formato
   che non controlliamo è il modo più rapido di stampare numeri sbagliati con sicurezza. */
export const LABRADOR = join(RADAR, 'Labrador');
export const brief = new Map<string, Date>();   // norm(account) → data del brief più recente
export const subId = new Map<string, string>(); // norm(account) → Sub ID risolto
if (existsSync(LABRADOR)) {
  for (const f of readdirSync(LABRADOR)) {
    const m = f.match(/^(.+)_(\d{4})(\d{2})(\d{2})-brief\.md$/);
    if (!m) continue;
    const d = new Date(+m[2], +m[3] - 1, +m[4]);
    const k = norm(m[1]);
    if (!brief.has(k) || +brief.get(k)! < +d) brief.set(k, d);
  }
  const sub = join(LABRADOR, 'sub_id.md');
  if (existsSync(sub)) for (const r of readFileSync(sub, 'utf8').split('\n')) {
    const m = r.match(/^(.+?)\s*=\s*(\d+)\s*·/);
    if (m) subId.set(norm(m[1]), m[2]);
  }
}
export const etaBrief = (account: string): number | undefined => {
  const d = brief.get(norm(account));
  return d ? giorni(d) : undefined;
};

/* ── gli eventi ───────────────────────────────────────────────────────────────
   `Radar/eventi.md`: una tabella `data | evento | account | iscrizione | note`.
   Il calendario costerebbe token e, soprattutto, un invito non dice chi è iscritto
   a un evento — la guest list dell'AI Forum stava in Teams, non in un invito. */
export interface Evento { quando?: Date; nome: string; account: string; iscrizione?: Date; note: string }
export const eventi: Evento[] = [];
export const fileEventi = join(RADAR, 'eventi.md');
if (existsSync(fileEventi)) {
  for (const r of readFileSync(fileEventi, 'utf8').split('\n')) {
    if (!r.trim().startsWith('|')) continue;
    const c = r.split('|').map((x) => x.trim());
    if (c.length < 5 || !c[1] || /^-+$/.test(c[1]) || /^data$/i.test(c[1])) continue;
    const acc = (c[3] ?? '').replace(/^[—–-]$/, '');   // «—» vuol dire «non si sa», non è un valore
    eventi.push({ quando: data(c[1]), nome: c[2], account: acc, iscrizione: data(c[4] ?? ''), note: c[5] ?? '' });
  }
}

/* ── il battito del cron ──────────────────────────────────────────────────────
   Il giro automatico scrive un file ogni mattina anche quando non trova niente.
   Se il più recente è vecchio, il cron è fermo — e il 2 ott 2026 un sistema è morto
   senza che nessuno se ne accorgesse per dieci giorni, perché l'unico modo di
   vederlo era aprire una cartella vuota. */
export const dirGiri = join(RADAR, 'giri');
export let ultimoGiro: Date | undefined;
if (existsSync(dirGiri)) {
  const f = readdirSync(dirGiri).filter((x) => /^\d{8}-\d{4}\.md$/.test(x)).sort();
  if (f.length) ultimoGiro = data(f[f.length - 1].slice(0, 4) + '-' + f[f.length - 1].slice(4, 6) + '-' + f[f.length - 1].slice(6, 8));
}

/* ── la deriva fra sorgente e copia installata ────────────────────────────────
   launchd non riesce a eseguire uno script che sta in ~/Documents, quindi la copia
   che gira vive in ~/.local/bin: due file sono due file, e se divergono gira il
   vecchio senza che nessuno lo sappia. Il confronto sta QUI e non nello script perché
   zsh lanciato da launchd non riesce ad aprire i file del repo («operation not
   permitted»), mentre node sì — verificato il 13 ott 2026. */
export let deriva = false;
try {
  const sorgente = join(ROOT, 'scripts/radar-giro.sh');
  const installata = join(process.env.HOME ?? '', '.local/bin/radar-giro');
  if (existsSync(sorgente) && existsSync(installata)) {
    deriva = readFileSync(sorgente, 'utf8') !== readFileSync(installata, 'utf8');
  }
} catch { /* se non si riesce a confrontare, non si inventa un allarme */ }

/* ── abbinamento book ↔ cartella ──────────────────────────────────────────────
   Dichiarato in `Radar/alias_cartelle.md` (`nome nel book = cartella`), perché i nomi
   non si possono indovinare: `Telecom Italia` è `TIM`. In un posto solo, e nel Radar,
   perché è una proprietà della mappatura fra i due registri, non della storia di un
   account. Chi non è dichiarato si abbina solo per nome identico, e se non si abbina
   viene ELENCATO, non accoppiato a caso. */
export const alias = new Map<string, string>();
export const fileAlias = join(RADAR, 'alias_cartelle.md');
if (existsSync(fileAlias)) {
  for (const r of readFileSync(fileAlias, 'utf8').split('\n')) {
    const m = r.match(/^\s*([^=#`|]+?)\s*=\s*([^=#`|]+?)\s*$/);
    if (m) alias.set(norm(m[1]), norm(m[2]));
  }
}
export const perCartella = new Map<string, Conto>(conti.map((c) => [norm(c.cliente), c]));
export const contoDi = (account: string): Conto | undefined =>
  perCartella.get(alias.get(norm(account)) ?? norm(account));

export const bookScoperti = radar.book
  .filter((b) => { const c = contoDi(b.account); return !c || c.senzaRegistro; })
  .sort((a, b) => b.arr - a.arr);
export const cartelleCoperte = new Set(radar.book.map((b) => contoDi(b.account)?.cliente).filter(Boolean));
export const fuoriBook = conti.filter((c) => c.cliente !== 'Adobe' && !cartelleCoperte.has(c.cliente));

/* ── le aperture, lette da tutti i file ─────────────────────────────────────── */
export interface RigaReg { id: string; celle: string[]; iRiga: number; file: string }
export const FILE_REG = join(RADAR, 'Registro_opportunita.md');
export const testiReg = new Map<string, string[]>();
export const righeReg: RigaReg[] = [];
export const fileReg = [FILE_REG, ...readdirSync(RADAR)
  .filter((f) => /^Registro_aperture_\d{4}-\d{2}\.md$/.test(f)).sort().map((f) => join(RADAR, f))];
for (const file of fileReg) {
  if (!existsSync(file)) continue;
  const testo = readFileSync(file, 'utf8').split('\n');
  testiReg.set(file, testo);
  testo.forEach((r, i) => {
    if (!r.startsWith('|')) return;
    const celle = r.split('|').slice(1, -1).map((x) => x.trim());
    if (celle.length < 9 || !/^A-\d{8}-\d+$/.test(celle[0])) return;
    righeReg.push({ id: celle[0], celle, iRiga: i, file });
  });
}
