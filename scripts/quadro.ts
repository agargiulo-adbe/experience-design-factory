/**
 * quadro — le attività d'account in ordine di QUANDO vanno fatte, con la garanzia che
 * nessuna voce sparisca senza una decisione visibile.
 *
 * PERCHÉ ESISTE
 * Un quadro delle priorità costruito a mano in una sessione perde voci: entrano nel
 * ragionamento e ne escono senza che nessuno l'abbia deciso. Qui l'inventario è CHIUSO:
 * ogni voce ha un ID stabile, finisce in una classe o fra le escluse CON IL MOTIVO, e una
 * voce che c'era ieri e oggi non c'è si dichiara (chiusa, uscita, o persa). Se i conti non
 * tornano, il gate lo dice in testa ed esce con codice 3.
 *
 * DA DOVE LEGGE (zero token, solo file locali, via scripts/lib/registri.ts)
 *   C: casi aperti dei registri        S: segnali del Registro opportunità
 *   A: aperture recenti                O: trattative del Radar (Panorama P4)
 *   R: rinnovi del Radar               E: eventi (Radar/eventi.md)
 *   X: experience toccate in apps/     D: cartelle d'account modificate di recente
 *   G: gruppi della patch senza cartella
 *   V: voci VIVE, che la sessione `/quadro` aggiunge da calendario, posta, Teams,
 *      WhatsApp e trascrizioni in Radar/quadri/vive.md
 *
 * LE REGOLE
 * Il MECCANISMO sta qui (file tracciato: niente nomi). I VALORI — quali account sono
 * high-touch, quali rinnovi hanno una strategia, gli override — stanno in
 * Radar/quadri/regole.md, git-ignorato. Lo script lo crea vuoto, con la sua legenda.
 *
 *   pnpm quadro              la vista del mattino
 *   pnpm quadro --salva      …e la scrive in Radar/quadri/AAAAMMGG.{md,json}
 *   pnpm quadro --focus      la vista per il checkpoint: una riga per account, col
 *                            vocabolario del foglio della manager (High/Medium/Low/Null)
 *   pnpm quadro --tutte      stampa le escluse una per una invece che per motivo
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  ROOT, DOCS, RADAR, DEPOSITI, data, oggi, giorni, iso, taglia, norm, soldi,
  conti, radar, eventi, contoDi, righeReg, testiReg, FILE_REG,
} from './lib/registri';
import type { Conto, Caso } from './lib/registri';

process.stdout.on('error', (e: NodeJS.ErrnoException) => { if (e.code !== 'EPIPE') throw e; });

const SALVA = process.argv.includes('--salva');
const FOCUS = process.argv.includes('--focus');
const TUTTE = process.argv.includes('--tutte');
/* --presenta: la vista che si fa vedere all'utente. Rifiuta di stampare come fatto un P1 o un
   high-touch il cui account non ha una VERIFICA di oggi in Radar/quadri/verifiche.md. Nasce il
   21 dic 2026: il primo giro presentava come attuali passi scritti nei registri giorni prima,
   mentre le decisioni vere stavano nelle sessioni d'account e nel checkpoint della mattina. */
const PRESENTA = process.argv.includes('--presenta');

/* Le soglie. «P1» vuol dire PRIORITÀ MASSIMA, non un periodo: un'azione con una data
   entro tre settimane, o già scaduta. */
const GIORNI_P1 = 21;
const GIORNI_EVENTO_P1 = 14;      // un evento entro due settimane chiede preparazione ora
const GIORNI_EVENTO_FINESTRA = 42; // sei settimane: oltre, non è ancora lavoro
const GIORNI_APP = 45;
const GIORNI_CARTELLA = 30;
const GIORNI_RINNOVO = 180;
const GIORNI_APERTURA = 45;
const MESI_RESIDUO = 18;

const QUADRI = join(RADAR, 'quadri');
const FILE_REGOLE = join(QUADRI, 'regole.md');
const FILE_VIVE = join(QUADRI, 'vive.md');
const FILE_CAL = join(QUADRI, 'calendario.md');
const FILE_VERIFICHE = join(QUADRI, 'verifiche.md');

/* App della Factory che non sono di un cliente: non chiedono un caso d'account. */
const APP_INTERNE = new Set(['console', 'factory-hub', 'factory-showcase', 'atelier', 'aperture-email']);

type Classe = 'P1' | 'high-touch' | 'P2' | 'passaggio' | 'presidio' | 'esclusa' | 'chiusa';
const CLASSI: Classe[] = ['P1', 'high-touch', 'P2', 'passaggio', 'presidio', 'esclusa', 'chiusa'];
interface Voce {
  id: string; fonte: string; account: string; cartella?: string; titolo: string;
  quando?: Date; palla?: string;
  classe?: Classe; motivo?: string; dopo?: string;   // dopo = il comando successivo
  tipo?: string;                                       // solo le voci vive: il tipo dichiarato
}

const slug = (s: string): string => norm(s).replace(/ /g, '-').slice(0, 40);
const MESI_IT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
/** La data d'azione di un passo scritto in prosa: «entro <data>» se c'è, se no la prima data
    del testo, anche senza anno («call il 13 gen»). Senza anno vale la più vicina a oggi: un
    «13 gen» scritto a dicembre è gennaio prossimo, non di undici mesi fa. */
const dataNelTesto = (t: string): Date | undefined => {
  const entro = t.match(/entro\s+(.+?)\s*$/i);
  const d = (entro && data(entro[1])) || data(t);
  if (d) return d;
  const m = t.match(/\b(\d{1,2})\s+(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)[a-z]*\b(?!\s+\d{4})/i);
  if (!m) return undefined;
  const cand = [-1, 0, 1].map((dy) => new Date(oggi.getFullYear() + dy, MESI_IT.indexOf(m[2].toLowerCase()), +m[1]));
  return cand.sort((a, b) => Math.abs(+a - +oggi) - Math.abs(+b - +oggi))[0];
};
/* Un passo scaduto da più di una settimana non è un'urgenza: è un registro che non dice più
   dove siamo. Va in P2 col motivo, perché la cosa da fare è aggiornarlo, non eseguirlo. */
const GIORNI_SCADUTO_P1 = 7;

/* ── regole.md: i VALORI delle regole ──────────────────────────────────────────── */
const LEGENDA_REGOLE = `# Regole del quadro

I valori delle regole di \`pnpm quadro\`: il meccanismo sta nello script, i nomi qui
(questo file è git-ignorato). Una riga per voce, nel formato indicato in ogni sezione.

## High-touch
Casi che vanno nella sezione fissa dei programmi high-touch/POD.
\`- <cartella> · <parola che compare nel nome del caso>\`

## Rinnovi con strategia
Rinnovi che NON vanno al Renewal Specialist, perché serve una strategia da fare oggi.
\`- <account>\`

## Presidio
Account che si presidiano senza un'azione datata.
\`- <cartella>\`

## App
Abbinamento esplicito di un'experience in apps/ alla cartella dell'account.
\`- <app> = <cartella>\`

## Classi
Override di una voce: vince sulla regola automatica. Classi: P1, high-touch, P2,
passaggio, presidio, esclusa. La data è facoltativa.
\`- <ID> = <classe> · <AAAA-MM-GG> · <motivo>\`

## Uscite
Voci uscite dal quadro di ieri con un motivo che lo script non vede da sé.
\`- <ID> · <motivo>\`

## Focus della manager
Dal foglio della manager e dalle DECISIONI del checkpoint (letto nella trascrizione intera).
La riassegnazione non è una nota: sposta i casi dell'account fra i passaggi.
\`- <account> = High|Medium|Low|Null · <a chi passa, o vuoto>\`

## Sessioni
La sessione d'account che conosce lo stato di oggi, da interrogare prima di presentare un P1.
\`- <cartella> = <nome della sessione in ListAgents>\`
`;

const LEGENDA_VIVE = `# Voci vive del quadro

Le aggiunge la sessione \`/quadro\` da calendario, posta, Teams, WhatsApp e trascrizioni.
Una voce entra **solo se il thread è stato ricontrollato**, e porta la sua fonte
(\`thread <id>\`, \`Teams <data, chi>\`, \`WhatsApp <data, chi>\`, \`/Plaud/<file>\`, \`calendario <data>\`).
Tipo: deal · strategia · high-touch · presidio · idea · rinnovo · evento · chiusa.
Una voce si chiude con una riga nuova di tipo \`chiusa\` che ne ripete l'ID nella colonna Voce.
Nessun «|» nel testo di una cella.

| ID | Account | Voce | Azione entro | Tipo | Fonte | Aggiunta |
|---|---|---|---|---|---|---|
`;

if (!existsSync(QUADRI)) mkdirSync(QUADRI, { recursive: true });
if (!existsSync(FILE_REGOLE)) writeFileSync(FILE_REGOLE, LEGENDA_REGOLE);
if (!existsSync(FILE_VIVE)) writeFileSync(FILE_VIVE, LEGENDA_VIVE);

const sezioni = (testo: string): Map<string, string[]> => {
  const out = new Map<string, string[]>();
  let cur = '';
  for (const r of testo.split('\n')) {
    const h = r.match(/^##\s+(.+?)\s*$/);
    if (h) { cur = norm(h[1]); out.set(cur, []); continue; }
    if (cur && /^-\s+\S/.test(r)) out.get(cur)!.push(r.replace(/^-\s+/, '').trim());
  }
  return out;
};
const reg = sezioni(readFileSync(FILE_REGOLE, 'utf8'));
const righeDi = (k: string): string[] => (reg.get(norm(k)) ?? []).filter((x) => !x.startsWith('`'));

const highTouch = righeDi('High-touch').map((x) => x.split(/\s+·\s+/).map((y) => norm(y)));
const strategia = new Set(righeDi('Rinnovi con strategia').map(norm));
const presidio = new Set(righeDi('Presidio').map(norm));
const appCartella = new Map(righeDi('App').map((x) => x.split(/\s*=\s*/)).filter((x) => x.length === 2).map(([a, c]) => [a.trim(), c.trim()]));
const override = new Map<string, { classe: Classe; quando?: Date; motivo: string }>();
for (const x of righeDi('Classi')) {
  const m = x.match(/^(\S+)\s*=\s*([\w-]+)\s*(?:·\s*(.*))?$/);
  if (!m || !CLASSI.includes(m[2] as Classe)) continue;
  const resto = (m[3] ?? '').split(/\s+·\s+/);
  const quando = data(resto[0] ?? '');
  override.set(m[1], { classe: m[2] as Classe, quando, motivo: (quando ? resto.slice(1) : resto).join(' · ') || 'override in regole.md' });
}
const usciteDichiarate = new Map(righeDi('Uscite').map((x) => { const [id, ...m] = x.split(/\s+·\s+/); return [id.trim(), m.join(' · ') || 'dichiarata in regole.md'] as const; }));
const focusRighe = righeDi('Focus della manager').map((x) => x.match(/^(.+?)\s*=\s*(High|Medium|Low|Null)\b\s*(?:·\s*(.*))?$/i)).filter((m): m is RegExpMatchArray => !!m);
const focusManager = new Map(focusRighe.map((m) => [norm(m[1]), m[2]]));
const riassegnato = new Map(focusRighe.filter((m) => (m[3] ?? '').trim()).map((m) => [norm(m[1]), m[3].trim()]));
const sessioni = new Map(righeDi('Sessioni').map((x) => x.split(/\s*=\s*/)).filter((x) => x.length === 2).map(([a, n]) => [norm(a), n.trim()]));
/** Un nome del foglio della manager («Poste POD», «ISP») si abbina per prefisso alla cartella. */
const daFoglio = <T,>(m: Map<string, T>, acc?: string): T | undefined => {
  if (!acc) return undefined;
  const k = norm(acc);
  return m.get(k) ?? [...m].find(([x]) => k.startsWith(x) || x.startsWith(k))?.[1];
};

/* Le verifiche di oggi: | AAAA-MM-GG | Account | Fonte | Esito |. Una per account, scritta dalla
   sessione /quadro DOPO aver sentito la fonte più fresca (sessione d'account, checkpoint, thread). */
const LEGENDA_VERIFICHE = `# Verifiche del quadro

Una riga per account, scritta da \`/quadro\` dopo aver sentito la fonte più fresca: la sessione
d'account, la trascrizione intera del checkpoint con la manager, il thread. \`pnpm quadro --presenta\`
non mostra come fatto un P1 o un high-touch senza la verifica del giorno.

| Data | Account | Fonte | Esito |
|---|---|---|---|
`;
if (!existsSync(FILE_VERIFICHE)) writeFileSync(FILE_VERIFICHE, LEGENDA_VERIFICHE);
const verificheOggi = new Map<string, { fonte: string; esito: string }>();
for (const r of readFileSync(FILE_VERIFICHE, 'utf8').split('\n')) {
  const c = r.split('|').slice(1, -1).map((x) => x.trim());
  if (c.length < 4 || c[0] !== iso(oggi)) continue;
  // la chiave è l'ID della voce (C:…, S:…): una verifica per ACCOUNT non basta, vedi verificaDi
  verificheOggi.set(c[1], { fonte: c[2], esito: c[3] });
}

/* ── gli abbinamenti ────────────────────────────────────────────────────────────── */
const aperti = (c: Conto): Caso[] => c.casi.filter((k) => !k.chiuso);
/** Il nome di un account come lo scrive il Registro («Gruppo (Società)»,
    «Cliente (fuori book)») → la cartella. Si prova il nome intero, poi senza parentesi, poi il
    prefisso; se niente combacia, `undefined` — non si accoppia a caso. */
const contoPer = (nome: string): Conto | undefined => {
  const nudo = nome.replace(/\s*\(.*$/, '').trim();
  return contoDi(nome) ?? contoDi(nudo)
    ?? conti.find((c) => norm(nudo).length > 2 && (norm(nudo) === norm(c.cliente) || norm(nudo).startsWith(norm(c.cliente) + ' ') || norm(c.cliente).startsWith(norm(nudo) + ' ')));
};
const fuoriPatch = (account: string): string | undefined => {
  if (!radar.miaFlm || !radar.patch.size) return undefined;
  const p = radar.patch.get(norm(account));
  if (!p || p.flm === radar.miaFlm || radar.interim.has(p.flm)) return undefined;
  return p.flm;
};
const casoAperto = (c?: Conto): Caso | undefined => (c && !c.senzaRegistro ? aperti(c)[0] : undefined);

/* ── l'inventario ──────────────────────────────────────────────────────────────── */
const voci: Voce[] = [];
const ids = new Set<string>();
const aggiungi = (v: Voce): void => {
  let id = v.id; let n = 2;
  while (ids.has(id)) id = `${v.id}#${n++}`;   // due casi con lo stesso nome restano due voci
  ids.add(id);
  voci.push({ ...v, id });
};

// C — i casi aperti
for (const c of conti) for (const k of aperti(c)) {
  aggiungi({ id: `C:${slug(c.cliente)}/${slug(k.nome)}`, fonte: `${c.cliente}/ACCOUNT.md`, account: c.cliente,
    cartella: c.cliente, titolo: `${k.nome}${k.passo ? ` — ${k.passo}` : ''}`, quando: k.scadenza ?? dataNelTesto(k.passo ?? ''), palla: k.palla });
}

// S — i segnali del Registro opportunità
interface Segnale { id: string; account: string; testo: string; prodotto: string; decisione: string; agg?: Date }
const segnali: Segnale[] = [];
for (const r of testiReg.get(FILE_REG) ?? []) {
  if (!r.startsWith('|')) continue;
  const c = r.split('|').slice(1, -1).map((x) => x.trim());
  if (c.length < 9 || !/^[A-Z]{2,4}-\d{2,}$/.test(c[0])) continue;
  segnali.push({ id: c[0], account: c[2], testo: c[3], prodotto: c[4], decisione: c[8], agg: data(c[6]) });
}
for (const s of segnali) {
  const conto = contoPer(s.account);
  aggiungi({ id: `S:${s.id}`, fonte: 'Radar/Registro_opportunita.md', account: s.account, cartella: conto?.cliente,
    titolo: `${s.id} ${taglia(s.prodotto, 40)} — ${taglia(s.testo.replace(/\*\*/g, ''), 70)}` });
}

// A — le aperture: quelle senza decisione, e quelle decise di recente
for (const r of righeReg) {
  const agg = data(r.celle[6]);
  const dec = r.celle[8];
  if (dec && (!agg || giorni(agg) > GIORNI_APERTURA)) continue;
  aggiungi({ id: `A:${r.id}`, fonte: r.file.replace(RADAR + '/', 'Radar/'), account: r.celle[2],
    cartella: contoPer(r.celle[2])?.cliente, titolo: `${r.id} ${taglia(r.celle[4], 40)}${dec ? ` (${dec})` : ''}` });
}

// O — le trattative del Radar
for (const o of radar.opportunita) {
  aggiungi({ id: `O:${slug(o.account)}/${slug(o.nome || o.prodotto)}`, fonte: 'Radar/Panorama', account: o.account,
    cartella: contoPer(o.account)?.cliente, titolo: `${o.prodotto} ${soldi(o.valore)} · ${o.stage}`, quando: o.chiude });
}

// R — i rinnovi entro sei mesi
for (const r of radar.rinnovi.filter((x) => giorni(x.quando) <= 0 && giorni(x.quando) > -GIORNI_RINNOVO)) {
  aggiungi({ id: `R:${slug(r.account)}/${slug(r.prodotto)}/${iso(r.quando)}`, fonte: 'Radar/Panorama', account: r.account,
    cartella: contoPer(r.account)?.cliente, titolo: `rinnovo ${r.prodotto} ${soldi(r.rbob)}`, quando: r.quando });
}

// E — gli eventi da ieri a sei settimane
for (const e of eventi.filter((x) => x.quando && giorni(x.quando) <= 1 && giorni(x.quando) > -GIORNI_EVENTO_FINESTRA)) {
  const acc = e.account.split(/\s*,\s*/)[0] ?? '';
  aggiungi({ id: `E:${iso(e.quando!)}/${slug(e.nome)}`, fonte: 'Radar/eventi.md', account: e.account || '—',
    cartella: acc ? contoPer(acc)?.cliente : undefined, titolo: e.nome, quando: e.quando });
}

// X — le experience toccate di recente
const dirApps = join(ROOT, 'apps');
for (const app of existsSync(dirApps) ? readdirSync(dirApps).sort() : []) {
  if (!statSync(join(dirApps, app)).isDirectory()) continue;
  let ultimo = '';
  try { ultimo = execFileSync('git', ['log', '-1', `--since=${GIORNI_APP}.days`, '--format=%cs', '--', `apps/${app}`], { cwd: ROOT, encoding: 'utf8' }).trim(); } catch { /* niente git: niente voce */ }
  if (!ultimo) continue;
  const dich = appCartella.get(app);
  const conto = dich ? conti.find((c) => norm(c.cliente) === norm(dich))
    : conti.find((c) => c.cliente !== 'Adobe' && norm(app.split('-')[0]).length > 2 && norm(c.cliente).replace(/ /g, '').startsWith(norm(app.split('-')[0])));
  aggiungi({ id: `X:${app}`, fonte: `apps/${app} (git, ${ultimo})`, account: conto?.cliente ?? '—', cartella: conto?.cliente,
    titolo: `experience ${app}, ultimo commit ${ultimo}` });
}

// D — le cartelle d'account modificate di recente
const piuRecenteIn = (dir: string, prof = 0): number => {
  let m = 0;
  for (const f of readdirSync(dir)) {
    if (f.startsWith('.')) continue;
    const p = join(dir, f);
    let s; try { s = statSync(p); } catch { continue; }
    if (s.isDirectory()) { if (prof < 3) m = Math.max(m, piuRecenteIn(p, prof + 1)); }
    else m = Math.max(m, +s.mtime);
  }
  return m;
};
for (const c of conti) {
  if (c.cliente === 'Adobe' || DEPOSITI.has(c.cliente)) continue;
  const m = piuRecenteIn(join(DOCS, c.cliente));
  if (!m || giorni(new Date(m)) > GIORNI_CARTELLA) continue;
  aggiungi({ id: `D:${slug(c.cliente)}`, fonte: `docs/${c.cliente}/ (file del ${iso(new Date(m))})`, account: c.cliente,
    cartella: c.cliente, titolo: `cartella modificata il ${iso(new Date(m))}` });
}

// G — i gruppi della patch senza cartella
for (const g of radar.gruppiMiaPatch.filter((x) => !contoPer(x.gruppo))) {
  aggiungi({ id: `G:${slug(g.gruppo)}`, fonte: 'Radar/Mappa_Account/Patch_FY27.md', account: g.gruppo,
    titolo: `gruppo della patch, AE ${g.ae || '—'}, pipe ${soldi(g.pyOpen)}` });
}

// V — le voci vive
interface Viva { id: string; account: string; voce: string; entro?: Date; tipo: string; fonte: string; aggiunta: string }
const vive: Viva[] = [];
for (const r of readFileSync(FILE_VIVE, 'utf8').split('\n')) {
  if (!r.startsWith('|')) continue;
  const c = r.split('|').slice(1, -1).map((x) => x.trim());
  if (c.length < 7 || !/^V-\d{8}-\d+$/.test(c[0])) continue;
  vive.push({ id: c[0], account: c[1], voce: c[2], entro: data(c[3]), tipo: norm(c[4]), fonte: c[5], aggiunta: c[6] });
}
const viveChiuse = new Map<string, Viva>();
for (const v of vive.filter((x) => x.tipo === 'chiusa')) {
  const bersaglio = v.voce.match(/\b([A-Z]:\S+|V-\d{8}-\d+)/)?.[1];
  if (bersaglio) viveChiuse.set(bersaglio.startsWith('V-') ? `V:${bersaglio}` : bersaglio, v);
}
for (const v of vive) {
  if (v.tipo === 'chiusa' || viveChiuse.has(`V:${v.id}`)) continue;
  aggiungi({ id: `V:${v.id}`, fonte: v.fonte, account: v.account, cartella: contoPer(v.account)?.cliente,
    titolo: `${v.voce} [${v.tipo}]`, quando: v.entro, tipo: v.tipo.replace(/ /g, '-') });
}

/* ── la classificazione ─────────────────────────────────────────────────────────
   Una regola per tipo di fonte, scritta. L'ordine delle regole è la gerarchia: l'override
   dichiarato vince, poi la patch, poi il tipo. Ogni esclusa porta il motivo, sempre. */
const dataP1 = (d?: Date): boolean => !!d && giorni(d) > -GIORNI_P1;   // entro tre settimane, o già passata
const casoDi = (v: Voce): Caso | undefined => casoAperto(v.cartella ? conti.find((c) => c.cliente === v.cartella) : undefined);
const passo = (v: Voce): string => `/account-open ${v.cartella ?? v.account}`;

for (const v of voci) {
  const t = v.id[0];
  const ov = override.get(v.id);
  if (ov) { v.classe = ov.classe; v.motivo = ov.motivo; if (ov.quando) v.quando = ov.quando; v.dopo = passo(v); continue; }
  /* La decisione della manager vince sul registro: un account riassegnato nel checkpoint non è
     più lavoro da fare, è un passaggio da chiudere. Vale per casi e voci vive.
     ECCEZIONE: una riassegnazione con «dal <data>» futura. Fino a quella data l'account resta
     tuo, anche se è uscito dalla patch: chi lo riceve non c'è ancora (21 dic 2026, un account
     passato a un collega in paternità fino a fine gennaio). Senza la data, il quadro lo
     metteva fra i passaggi e il lavoro di sei settimane spariva dalle priorità. */
  const ria = daFoglio(riassegnato, v.cartella ?? v.account);
  const riaDal = ria ? data(ria.match(/\bdal\s+(\S+)/i)?.[1] ?? '') : undefined;
  const riaFutura = !!riaDal && giorni(riaDal) < 0;
  if (ria && !riaFutura && (t === 'C' || t === 'V')) { v.classe = 'passaggio'; v.motivo = `riassegnato nel checkpoint: ${ria}`; v.dopo = passo(v); continue; }
  const flm = riaFutura ? undefined : (fuoriPatch(v.account) ?? (v.cartella ? fuoriPatch(v.cartella) : undefined));
  const k = casoDi(v);

  if (t === 'C') {
    const nomeCaso = norm(v.titolo);
    if (flm) { v.classe = 'passaggio'; v.motivo = `account passato alla patch ${flm}`; }
    else if (highTouch.some(([c, p]) => c === norm(v.cartella!) && (!p || nomeCaso.includes(p)))) { v.classe = 'high-touch'; v.motivo = 'programma high-touch (regole.md)'; }
    else if (presidio.has(norm(v.cartella!))) { v.classe = 'presidio'; v.motivo = 'account di presidio (regole.md)'; }
    else if (v.quando && giorni(v.quando) > GIORNI_SCADUTO_P1) { v.classe = 'P2'; v.motivo = `passo scaduto da ${giorni(v.quando)} gg: il registro va aggiornato`; }
    else if (dataP1(v.quando)) { v.classe = 'P1'; v.motivo = giorni(v.quando!) > 0 ? `passo scaduto da ${giorni(v.quando!)} gg` : 'passo datato entro tre settimane'; }
    else if (v.quando) { v.classe = 'P2'; v.motivo = 'passo datato oltre tre settimane'; }
    else { v.classe = 'P2'; v.motivo = 'passo senza data: va datato'; }
    v.dopo = passo(v);
  } else if (t === 'S') {
    const s = segnali.find((x) => `S:${x.id}` === v.id)!;
    if (/^no\b/i.test(s.decisione)) { v.classe = 'esclusa'; v.motivo = 'deciso NO nel Registro'; }
    else if (/^chius|superat/i.test(s.testo.replace(/\*/g, ''))) { v.classe = 'esclusa'; v.motivo = 'segnale chiuso o superato: va in archivio'; }
    else if (flm) { v.classe = 'esclusa'; v.motivo = `account nella patch ${flm}`; }
    else if (k) { v.classe = 'esclusa'; v.motivo = `dentro il caso «${taglia(k.nome, 40)}»`; }
    else if (/\bidea\b|ipotesi|nessuna conversazione|pre-pipeline/i.test(s.testo)) { v.classe = 'esclusa'; v.motivo = 'idea o segnale senza conversazione, non trattativa'; }
    else { v.classe = 'P2'; v.motivo = 'segnale aperto senza caso nel registro: aprire il caso o chiuderlo'; v.dopo = passo(v); }
  } else if (t === 'A') {
    const dec = v.titolo.match(/\((.+)\)$/)?.[1];
    if (!dec) { v.classe = 'presidio'; v.motivo = 'apertura senza decisione'; v.dopo = `pnpm accounts --decidi ${v.id.slice(2)} si|no|dopo`; }
    else { v.classe = 'esclusa'; v.motivo = `apertura decisa: ${taglia(dec, 20)}`; }
  } else if (t === 'O') {
    if (giorni(v.quando!) >= MESI_RESIDUO * 30) { v.classe = 'esclusa'; v.motivo = 'residuo di dati nel CRM (oltre 18 mesi)'; }
    else if (flm) { v.classe = 'esclusa'; v.motivo = `account nella patch ${flm}`; }
    else if (k) { v.classe = 'esclusa'; v.motivo = `dentro il caso «${taglia(k.nome, 40)}»`; }
    else { v.classe = 'esclusa'; v.motivo = 'solo CRM: nessun passo nei registri'; }
  } else if (t === 'R') {
    if (flm) { v.classe = 'esclusa'; v.motivo = `account nella patch ${flm}`; }
    else if (strategia.has(norm(v.account)) || (v.cartella && strategia.has(norm(v.cartella)))) {
      v.classe = 'P2'; v.motivo = 'rinnovo con una strategia da definire (regole.md)'; v.dopo = passo(v);
    } else { v.classe = 'esclusa'; v.motivo = 'rinnovo: lo porta il Renewal Specialist'; }
  } else if (t === 'E') {
    if (!v.cartella) { v.classe = 'esclusa'; v.motivo = 'evento senza account abbinato'; }
    else if (flm) { v.classe = 'esclusa'; v.motivo = `account nella patch ${flm}`; }
    else if (giorni(v.quando!) > -GIORNI_EVENTO_P1) { v.classe = 'P1'; v.motivo = 'evento entro due settimane: preparazione'; v.dopo = passo(v); }
    else { v.classe = 'P2'; v.motivo = 'evento entro sei settimane'; v.dopo = passo(v); }
  } else if (t === 'X') {
    const app = v.id.slice(2);
    if (APP_INTERNE.has(app)) { v.classe = 'esclusa'; v.motivo = 'experience interna della Factory'; }
    else if (!v.cartella) { v.classe = 'esclusa'; v.motivo = 'experience senza account abbinato: dichiararla in regole.md § App'; }
    else if (k) { v.classe = 'esclusa'; v.motivo = `dentro il caso «${taglia(k.nome, 40)}»`; }
    else { v.classe = 'P2'; v.motivo = 'experience in lavorazione senza un caso aperto'; v.dopo = passo(v); }
  } else if (t === 'D') {
    const c = conti.find((x) => x.cliente === v.cartella)!;
    if (flm) { v.classe = 'esclusa'; v.motivo = `account nella patch ${flm}`; }
    else if (k) { v.classe = 'esclusa'; v.motivo = 'coperta dai casi aperti'; }
    else if (c.senzaRegistro) { v.classe = 'P2'; v.motivo = 'cartella attiva senza registro'; v.dopo = passo(v); }
    else { v.classe = 'P2'; v.motivo = 'lavoro recente senza un caso aperto'; v.dopo = passo(v); }
  } else if (t === 'G') {
    v.classe = 'esclusa'; v.motivo = 'gruppo della patch senza cartella: copertura da costruire';
  } else if (t === 'V') {
    const tipo = v.tipo ?? '';
    if (flm) { v.classe = 'passaggio'; v.motivo = `account passato alla patch ${flm}`; }
    else if (tipo === 'high-touch') { v.classe = 'high-touch'; v.motivo = 'programma high-touch (voce viva)'; }
    else if (tipo === 'presidio') { v.classe = 'presidio'; v.motivo = 'presidio (voce viva)'; }
    else if (tipo === 'idea') { v.classe = 'esclusa'; v.motivo = 'idea nostra, non trattativa'; }
    else if (tipo === 'rinnovo' && !strategia.has(norm(v.account))) { v.classe = 'esclusa'; v.motivo = 'rinnovo: lo porta il Renewal Specialist'; }
    else if (dataP1(v.quando)) { v.classe = 'P1'; v.motivo = 'azione datata entro tre settimane (voce viva)'; }
    else { v.classe = 'P2'; v.motivo = v.quando ? 'azione datata oltre tre settimane (voce viva)' : 'voce viva senza data'; }
    if (v.classe !== 'esclusa') v.dopo = passo(v);
  }
  if (riaFutura && v.classe !== 'esclusa') v.motivo = `${v.motivo} · tuo fino al ${iso(new Date(+riaDal! - 86_400_000))}, poi passa: ${ria}`;
}

/* ── il giro precedente e il diff ────────────────────────────────────────────── */
interface Salvata { id: string; classe: Classe | 'persa'; titolo: string; account: string; motivo?: string }
const oggiK = iso(oggi).replace(/-/g, '');
const precedenti = readdirSync(QUADRI).filter((f) => /^\d{8}\.json$/.test(f) && f.slice(0, 8) !== oggiK).sort();
const filePrec = precedenti.length ? join(QUADRI, precedenti[precedenti.length - 1]) : undefined;
const prec: Salvata[] = filePrec ? JSON.parse(readFileSync(filePrec, 'utf8')).voci : [];
const ora = new Map(voci.map((v) => [v.id, v]));
const uscite: { s: Salvata; motivo: string }[] = [];
const perse: Salvata[] = [];
for (const s of prec) {
  if (ora.has(s.id)) continue;
  let motivo = usciteDichiarate.get(s.id) ?? (viveChiuse.has(s.id) ? `chiusa: ${viveChiuse.get(s.id)!.fonte}` : undefined);
  if (!motivo && s.id.startsWith('C:')) {
    const [cart, nome] = s.id.slice(2).split('/');
    const k = conti.find((c) => slug(c.cliente) === cart)?.casi.find((x) => slug(x.nome) === nome.replace(/#\d+$/, ''));
    if (k?.chiuso) motivo = `caso chiuso il ${iso(k.chiuso)}`;
  }
  if (!motivo && s.id.startsWith('A:')) {
    const r = righeReg.find((x) => `A:${x.id}` === s.id);
    if (r?.celle[8]) motivo = `apertura decisa: ${r.celle[8]}`;
    else if (r) motivo = 'apertura fuori dalla finestra di 45 giorni';
  }
  if (!motivo && s.id.startsWith('E:') && data(s.id.slice(2, 12)) && giorni(data(s.id.slice(2, 12))!) > 1) motivo = 'evento passato';
  if (!motivo && s.id.startsWith('S:') && existsSync(join(RADAR, 'Registro_opportunita_archivio.md'))
    && readFileSync(join(RADAR, 'Registro_opportunita_archivio.md'), 'utf8').includes(`| ${s.id.slice(2)} |`)) motivo = 'segnale archiviato';
  if (!motivo && s.id.startsWith('X:')) motivo = `nessun commit negli ultimi ${GIORNI_APP} giorni`;
  if (!motivo && s.id.startsWith('D:')) motivo = `nessuna modifica negli ultimi ${GIORNI_CARTELLA} giorni`;
  if (motivo) uscite.push({ s, motivo }); else perse.push(s);
}
const cambiate = prec.filter((s) => ora.has(s.id) && s.classe !== 'persa' && s.classe !== ora.get(s.id)!.classe)
  .map((s) => ({ s, v: ora.get(s.id)! }));
const nuove = filePrec ? voci.filter((v) => !prec.some((s) => s.id === v.id)) : [];

/* ── il gate di completezza ──────────────────────────────────────────────────── */
const per = (c: Classe): Voce[] => voci.filter((v) => v.classe === c);
const senzaClasse = voci.filter((v) => !v.classe);
const senzaMotivo = voci.filter((v) => v.classe === 'esclusa' && !v.motivo);
const somma = CLASSI.reduce((t, c) => t + per(c).length, 0);
const gateOk = !senzaClasse.length && !senzaMotivo.length && somma === voci.length && !perse.length;

/* ── fonti e forma delle settimane ───────────────────────────────────────────── */
const mtime = (p: string): Date | undefined => (existsSync(p) ? statSync(p).mtime : undefined);
const vivaUltima = vive.map((v) => data(v.id.slice(2, 6) + '-' + v.id.slice(6, 8) + '-' + v.id.slice(8, 10))).filter(Boolean).sort((a, b) => +b! - +a!)[0];
const calData = mtime(FILE_CAL);
const settimane: string[] = [];
if (existsSync(FILE_CAL)) {
  const conteggi = new Map<string, number>();
  const assenze: string[] = [];
  for (const r of readFileSync(FILE_CAL, 'utf8').split('\n')) {
    const d = data(r.match(/^-\s*(\d{4}-\d{2}-\d{2})/)?.[1] ?? '');
    if (!d) continue;
    if (/\b(PTO|ferie|assente|OOO)\b/i.test(r)) { assenze.push(taglia(r.replace(/^-\s*/, ''), 60)); continue; }
    const lun = new Date(d); lun.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    conteggi.set(iso(lun), (conteggi.get(iso(lun)) ?? 0) + 1);
  }
  for (const [k, n] of [...conteggi].sort()) if (giorni(data(k)!) < 7) settimane.push(`${k.slice(8)}/${k.slice(5, 7)} ${'▮'.repeat(Math.min(n, 20))} ${n}`);
  if (assenze.length) settimane.push(`assenze: ${assenze.join(' · ')}`);
}

/* ── uscita ──────────────────────────────────────────────────────────────────── */
const out: string[] = [];
const p = (s = ''): void => { out.push(s); };
const quandoS = (d?: Date): string => (d ? `${String(d.getDate()).padStart(2)} ${['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'][d.getMonth()]}` : '  —   ');
/* Una verifica vale per UNA voce, nominata col suo ID. La prima versione accettava una riga per
   account, e il segno ✓ copriva anche i passi superati dello stesso account (21 dic 2026: un caso
   «entro il 21» già passato, mostrato come verificato perché un altro caso dell'account lo era).
   Una voce viva aggiunta OGGI è verificata dalla sua fonte, che ha dovuto leggere per entrare. */
const verificaDi = (v: Voce): { fonte: string; esito: string } | undefined => {
  const r = verificheOggi.get(v.id);
  if (r) return r;
  if (v.id.startsWith('V:')) {
    const viva = vive.find((x) => `V:${x.id}` === v.id);
    if (viva && viva.aggiunta === iso(oggi)) return { fonte: viva.fonte, esito: 'voce viva di oggi, dalla fonte letta' };
  }
  return undefined;
};
const daVerificare = (v: Voce): boolean => (v.classe === 'P1' || v.classe === 'high-touch') && !verificaDi(v);
const riga = (v: Voce): string => {
  const ver = verificaDi(v);
  const ses = daFoglio(sessioni, v.cartella ?? v.account);
  const stato = (v.classe === 'P1' || v.classe === 'high-touch')
    ? (ver ? `\n           ✓ verificato oggi · ${taglia(ver.fonte, 40)} · ${taglia(ver.esito, 90)}`
      : `\n           ⚠ NON VERIFICATO — è il testo del registro, non lo stato di oggi${ses ? ` · chiedere a «${ses}»` : ''}`)
    : '';
  return `  ${quandoS(v.quando)}  ${taglia(v.account, 22).padEnd(22)} ${taglia(v.titolo, 78)}` +
    `${v.palla ? ` · palla: ${taglia(v.palla, 24)}` : ''}\n           ${v.motivo ?? ''}${v.dopo ? `  →  ${v.dopo}` : ''}  [${v.id}]${stato}`;
};
const ordina = (l: Voce[]): Voce[] => [...l].sort((a, b) => (+(a.quando ?? 9e15)) - (+(b.quando ?? 9e15)) || a.account.localeCompare(b.account));

const snap = radar.snapshot ? giorni(radar.snapshot) : undefined;
const cieche = [
  !calData || giorni(calData) > 7 ? 'calendario' : '',
  !vivaUltima || giorni(vivaUltima) > 1 ? 'posta · Teams · WhatsApp · trascrizioni' : '',
].filter(Boolean);

if (FOCUS) {
  /* La vista per il checkpoint: una riga per ACCOUNT, perché il foglio della manager è
     per account. Il Focus si deriva dalla voce più alta; lo scarto col foglio si dice. */
  const peso: Record<string, number> = { P1: 4, 'high-touch': 4, P2: 3, presidio: 2, passaggio: 1, esclusa: 0, chiusa: 0 };
  const FOC = ['Null', 'Null', 'Low', 'Medium', 'High'];
  const perAcc = new Map<string, Voce[]>();
  for (const v of voci) {
    if (v.classe === 'chiusa' || v.account === '—') continue;
    const k = v.cartella ?? v.account;
    perAcc.set(k, [...(perAcc.get(k) ?? []), v]);
  }
  p(`QUADRO · vista per il checkpoint · ${oggi.toLocaleDateString('it-IT')} · ${perAcc.size} account`);
  p('');
  p('| Account | Focus | Riassegnazione | Prossima azione | Voci | Foglio della manager |');
  p('|---|---|---|---|---|---|');
  const righe = [...perAcc].map(([acc, vv]) => {
    const max = Math.max(...vv.map((v) => peso[v.classe!]));
    const pass = vv.find((v) => v.classe === 'passaggio');
    const prima = ordina(vv.filter((v) => peso[v.classe!] === max))[0];
    const fm = focusManager.get(norm(acc)) ?? [...focusManager].find(([k]) => norm(acc).startsWith(k) || k.startsWith(norm(acc)))?.[1];
    return { acc, max, focus: FOC[max], pass, prima, n: vv.length, fm };
  }).sort((a, b) => b.max - a.max || (+(a.prima.quando ?? 9e15)) - (+(b.prima.quando ?? 9e15)));
  for (const r of righe) {
    const scarto = r.fm && norm(r.fm) !== norm(r.focus) ? ` ⚠ ${r.fm}` : r.fm ?? '—';
    p(`| ${r.acc} | ${r.focus} | ${r.pass ? `sì — ${r.pass.motivo}` : ''} | ${r.max ? `${quandoS(r.prima.quando).trim()} ${taglia(r.prima.titolo, 60)}` : taglia(r.prima.motivo ?? '', 60)} | ${r.n} | ${scarto} |`);
  }
  const mancanti = [...focusManager.keys()].filter((k) => !righe.some((r) => norm(r.acc) === k || norm(r.acc).startsWith(k) || k.startsWith(norm(r.acc))));
  if (mancanti.length) { p(''); p(`⚠ Nel foglio della manager e NON nel quadro (${mancanti.length}): ${mancanti.join(' · ')}`); }
  console.log(out.join('\n'));
  process.exit(gateOk ? 0 : 3);
}

p(`QUADRO · ${oggi.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${voci.length} voci`);
p(`Gate ${gateOk ? '✓' : '⛔'} · P1 ${per('P1').length} · high-touch ${per('high-touch').length} · P2 ${per('P2').length} · passaggi ${per('passaggio').length} · presidio ${per('presidio').length} · escluse ${per('esclusa').length}` +
  ` = ${somma}${perse.length ? ` · ${perse.length} PERSE` : ''}`);
const nonVerificate = voci.filter(daVerificare);
const nonVerificati = [...new Set(nonVerificate.map((v) => v.cartella ?? v.account))];
const daP1 = voci.filter((v) => v.classe === 'P1' || v.classe === 'high-touch');
p(`Verifiche di oggi · ${daP1.length - nonVerificate.length}/${daP1.length} voci P1 o high-touch` +
  (nonVerificate.length ? ` · NON VERIFICATE su: ${nonVerificati.join(' · ')}` : ' ✓'));
if (PRESENTA && nonVerificati.length) {
  console.log(out.join('\n'));
  console.log(`\n⛔ --presenta rifiuta: ${nonVerificate.length} voci P1 o high-touch senza la verifica di oggi:`);
  for (const v of nonVerificate) console.log(`   ${v.id}  (${taglia(v.cartella ?? v.account, 20)}: ${taglia(v.titolo, 60)})`);
  console.log('   Per ognuna: lo stato dalla sessione d\'account o dalla fonte più fresca, poi UNA di tre cose:');
  console.log('   una riga in Radar/quadri/verifiche.md col suo ID · un override in regole.md § Classi · una voce viva che la sostituisce.');
  console.log('   Un P1 non verificato è il testo di un registro, che può avere giorni: presentarlo come stato di oggi è l\'errore da cui nasce questo controllo.');
  process.exit(4);
}
if (!gateOk) {
  p('  ⛔ IL QUADRO NON È COMPLETO:');
  if (senzaClasse.length) p(`     ${senzaClasse.length} voci senza classe: ${senzaClasse.map((v) => v.id).join(' · ')}`);
  if (senzaMotivo.length) p(`     ${senzaMotivo.length} escluse senza motivo: ${senzaMotivo.map((v) => v.id).join(' · ')}`);
  if (perse.length) p(`     ${perse.length} voci c'erano nel giro del ${precedenti.at(-1)!.slice(6, 8)}/${precedenti.at(-1)!.slice(4, 6)} e oggi no, senza un motivo: si dichiarano in Radar/quadri/regole.md § Uscite`);
}
p(`Fonti · registri e Radar letti${snap !== undefined ? ` (snapshot di ${snap} gg${snap > 45 ? ' ⚠' : ''})` : ''}` +
  ` · voci vive ${vive.length}${vivaUltima ? `, ultima del ${iso(vivaUltima)}` : ''}` +
  (cieche.length ? ` · CIECHE: ${cieche.join(' · ')} — le legge /quadro` : ''));
if (settimane.length) { p('Settimane (impegni in calendario):'); for (const s of settimane) p(`  ${s}`); }
if (filePrec) p(`Rispetto al giro del ${precedenti.at(-1)!.slice(6, 8)}/${precedenti.at(-1)!.slice(4, 6)}: ${nuove.length} nuove · ${uscite.length} uscite · ${cambiate.length} cambiate · ${perse.length} perse`);

/* La vista del mattino è corta: le voci che chiedono la stessa mossa (datare un passo,
   aggiornare un registro, decidere un'apertura) si contano per account in una riga sola.
   Restano voci dell'inventario, con il loro ID: `--tutte` le stampa una per una. */
const compatte = (v: Voce): string | undefined =>
  TUTTE ? undefined
    : /senza data: va datato/.test(v.motivo ?? '') ? 'Passi senza data — si datano con /account-open'
    : /il registro va aggiornato/.test(v.motivo ?? '') ? 'Passi scaduti da oltre una settimana — il registro va aggiornato'
    : v.id.startsWith('A:') ? 'Aperture senza decisione — pnpm accounts --decidi <id> si|no|dopo'
    : v.id.startsWith('R:') ? 'Rinnovi con una strategia da definire — /account-open <Account>'
    : undefined;
const sezione = (titolo: string, l: Voce[]): void => {
  if (!l.length) return;
  p(''); p(`${titolo} (${l.length})`);
  const gruppi = new Map<string, Voce[]>();
  for (const v of ordina(l)) {
    const g = compatte(v);
    if (g) gruppi.set(g, [...(gruppi.get(g) ?? []), v]); else p(riga(v));
  }
  for (const [g, vv] of gruppi) {
    const conti2 = new Map<string, number>();
    for (const v of vv) conti2.set(v.cartella ?? v.account, (conti2.get(v.cartella ?? v.account) ?? 0) + 1);
    p(`  ${g} (${vv.length}): ${[...conti2].sort((a, b) => b[1] - a[1]).map(([a, n]) => (n > 1 ? `${a} ${n}` : a)).join(' · ')}`);
  }
};
sezione('DA FARE — P1, per data d\'azione', per('P1'));
sezione('HIGH-TOUCH / POD', per('high-touch'));
sezione('P2', per('P2'));
sezione('PASSAGGI — account usciti dalla patch con lavoro aperto', per('passaggio'));
sezione('PRESIDIO', per('presidio'));

if (perse.length) {
  p(''); p(`⛔ PERSE (${perse.length}) — c'erano, ora no, e nessuna fonte dice perché`);
  for (const s of perse) p(`  ${taglia(s.account, 22).padEnd(22)} ${taglia(s.titolo, 70)}  [${s.id}]`);
}
if (uscite.length) {
  p(''); p(`CHIUSO DA IERI (${uscite.length})`);
  for (const { s, motivo } of uscite) p(`  ✓ ${taglia(s.account, 22).padEnd(22)} ${taglia(s.titolo, 60)} — ${motivo}`);
}
if (cambiate.length) {
  p(''); p(`CAMBIATE DA IERI (${cambiate.length})`);
  for (const { s, v } of cambiate) p(`  ${s.classe} → ${v.classe}  ${taglia(v.account, 20)} ${taglia(v.titolo, 50)} — ${v.motivo}`);
}

const escluse = per('esclusa');
if (escluse.length) {
  p(''); p(`ESCLUSE (${escluse.length}) — ognuna col motivo; si correggono in Radar/quadri/regole.md § Classi`);
  const perMotivo = new Map<string, Voce[]>();
  for (const v of escluse) {
    const m = (v.motivo ?? '').replace(/«.*»/, '«…»').replace(/(nella|alla) patch .+$/, '$1 patch …');
    perMotivo.set(m, [...(perMotivo.get(m) ?? []), v]);
  }
  for (const [m, l] of [...perMotivo].sort((a, b) => b[1].length - a[1].length)) {
    if (TUTTE) { p(`  ${m} (${l.length})`); for (const v of l) p(`     · ${taglia(v.account, 22)} ${taglia(v.titolo, 60)}  [${v.id}]`); }
    else p(`  ${m} (${l.length}): ${taglia(l.map((v) => v.cartella ?? (v.account !== '—' ? v.account : v.id.slice(2))).filter((x, i, a) => a.indexOf(x) === i).join(' · '), 150)}`);
  }
}
p('');
p('Lo script legge file locali. Calendario, posta, Teams, WhatsApp e trascrizioni li legge `/quadro`, che aggiunge le voci in Radar/quadri/vive.md.');

console.log(out.join('\n'));

if (SALVA) {
  const salvate: Salvata[] = [
    ...voci.map((v) => ({ id: v.id, classe: v.classe!, titolo: v.titolo, account: v.account, motivo: v.motivo })),
    // le perse si portano avanti: una voce persa resta nel giro finché qualcuno non ne dichiara l'uscita
    ...perse.map((s) => ({ ...s, classe: 'persa' as const })),
  ];
  writeFileSync(join(QUADRI, `${oggiK}.json`), JSON.stringify({ data: iso(oggi), gate: gateOk, voci: salvate }, null, 1));
  writeFileSync(join(QUADRI, `${oggiK}.md`), `# Quadro · ${iso(oggi)}\n\n\`\`\`\n${out.join('\n')}\n\`\`\`\n`);
}
process.exit(gateOk ? 0 : 3);
