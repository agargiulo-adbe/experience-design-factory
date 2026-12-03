/**
 * experiences.ts — the ONE source of truth for the Factory showcase site.
 *
 * Every numeric reference, KPI, count, list and skin/brand label on the site
 * derives from this array. Adding a new Experience Design here updates the hero
 * stats, the prose counts, the proof card grid and the architecture diagram
 * automatically — no template edits needed.
 *
 * `sections` = capitoli navigabili del deck, ESCLUSA la home e la pagina admin.
 *   Contati sulle rotte reali (ROUTE_SETS in scripts/deck-audit.ts + la nav
 *   costruita). Non stimare: se cambia la struttura, ricontare.
 *
 * `defaultPublished` = cosa vede lo showcase quando NON riesce a leggere lo stato
 *   di pubblicazione da Supabase (rete giù, chiavi ruotate, progetto in pausa).
 *   È un fail-closed deliberato: le experience nate da materiale di preparazione
 *   riservato restano fuori anche se il backend non risponde. Il toggle in Super
 *   Admin può accenderle, ma non è questo file a deciderlo.
 */

import type { ExperienceType } from '../../../../packages/core/src/data/experienceTypes';

const LIVE = 'https://agargiulo-adbe.github.io/experience-design-factory';

export interface Experience {
  /** stable id / manifest key — coincide con la cartella in apps/ */
  slug: string;
  /** experience (product) name */
  name: string;
  /** client / brand it's skinned for */
  client: string;
  /** tipo di deliverable (tassonomia 1 ott 2026): prospettiva · storia · blueprint · playbook · interno */
  type: ExperienceType;
  /** short brand label for the architecture skins diagram (e.g. "Max Mara") */
  brandLabel: string;
  /** live, deployed URL (absolute) */
  url: string;
  /** relative screenshot filename under /shots/ */
  shot: string;
  /** brand accent hex — drives the card + swatch + skin-diagram colour */
  accent: string;
  /** capitoli navigabili, home e admin escluse */
  sections: number;
  /** visibile di default quando lo stato remoto non è leggibile */
  defaultPublished: boolean;
  /** short bilingual tag line (mono, under the card name) */
  tag: { en: string; it: string };
  /** bilingual one-liner (card description) */
  desc: { en: string; it: string };
}

export const EXPERIENCES: Experience[] = [
  {
    slug: 'generazioni-maxmara',
    name: 'Generazioni',
    client: 'Max Mara',
    type: 'storia',
    brandLabel: 'Max Mara',
    url: `${LIVE}/generazioni-maxmara/`,
    shot: 'shots/maxmara.webp',
    accent: '#C19A6B',
    sections: 7,
    defaultPublished: true,
    tag: {
      en: 'Quiet-luxury · IT · the first instance',
      it: 'Quiet-luxury · IT · la prima istanza',
    },
    desc: {
      en: 'The founding experience. A generational, quiet-luxury journey that proved the engine and set the quality bar.',
      it: 'L\u2019esperienza fondativa. Un viaggio generazionale quiet-luxury che ha collaudato il motore e fissato lo standard di qualit\u00e0.',
    },
  },
  {
    slug: 'unicredit-engagement',
    name: 'Engagement Unlimited',
    client: 'UniCredit',
    type: 'storia',
    brandLabel: 'UniCredit',
    url: `${LIVE}/unicredit-engagement/`,
    shot: 'shots/unicredit.webp',
    accent: '#007A91',
    sections: 7,
    defaultPublished: true,
    tag: {
      en: 'Bilingual EN/IT · seven chapters, closing included',
      it: 'Bilingue EN/IT · sette capitoli, chiusura inclusa',
    },
    desc: {
      en: 'One customer story told in seven chapters, closing included, each one a live demo. Its design system is read from UniCredit\u2019s production CSS, not from a brand deck.',
      it: 'Una sola storia di cliente in sette capitoli, chiusura inclusa, ognuno una demo dal vivo. Il design system \u00e8 letto dal CSS di produzione di UniCredit, non da un brand book.',
    },
  },
  {
    slug: 'ferrari-racing',
    name: 'Pole Position',
    client: 'Ferrari Racing',
    type: 'blueprint',
    brandLabel: 'Ferrari Racing',
    url: `${LIVE}/ferrari-racing/`,
    shot: 'shots/ferrari.webp',
    accent: '#FF2800',
    sections: 9,
    defaultPublished: true,
    tag: {
      en: 'Bilingual EN/IT · motorsport · live product mockups',
      it: 'Bilingue EN/IT · motorsport · mockup di prodotto live',
    },
    desc: {
      en: 'A data-collaboration narrative from Maranello to every fan, with interactive Adobe product mockups and a scoping model priced by whoever uses it \u2014 no price list, scenarios kept private or shared by link.',
      it: 'Un racconto di data-collaboration da Maranello a ogni tifoso, con mockup interattivi dei prodotti Adobe e un modello di scoping a prezzi inseriti da chi lo usa, senza listino, con scenari privati o condivisi via link.',
    },
  },
  {
    slug: 'trenitalia-connessioni',
    name: 'Connessioni Intelligenti',
    client: 'FS Group',
    type: 'blueprint',
    brandLabel: 'FS Group',
    url: `${LIVE}/trenitalia-connessioni/`,
    shot: 'shots/trenitalia.webp',
    accent: '#d91835',
    sections: 12,
    defaultPublished: true,
    tag: {
      en: 'Forked deck · trunk + two self-contained branches',
      it: 'Deck biforcato · tronco + due rami autoconsistenti',
    },
    desc: {
      en: 'The same story splits at a fork into two self-contained branches \u2014 FS Park and Trenitalia \u2014 five mirrored chapters each, so one deck serves two audiences without a rebuild.',
      it: 'La stessa storia si biforca in due rami autoconsistenti \u2014 FS Park e Trenitalia \u2014 cinque capitoli speculari ciascuno: un deck solo per due platee, senza rebuild.',
    },
  },
  {
    slug: 'agos-trait-dunion',
    name: "Trait d'Union",
    client: 'Agos',
    type: 'blueprint',
    brandLabel: 'Agos',
    url: `${LIVE}/agos-trait-dunion/`,
    shot: 'shots/agos.webp',
    accent: '#06ABB8',
    sections: 7,
    defaultPublished: true,
    tag: {
      en: '7 chapters · IT · consumer credit',
      it: '7 capitoli · IT · credito al consumo',
    },
    desc: {
      en: 'Two worlds \u2014 digital and branch, acquisition and customer base \u2014 connected into one measurable customer intelligence, sequenced with the core transformation.',
      it: "Due mondi \u2014 digitale e filiale, acquisition e customer base \u2014 connessi in un'unica intelligenza del cliente, in sequenza con la trasformazione dei sistemi core.",
    },
  },
  {
    slug: 'atelier',
    name: 'Experience Atelier',
    client: 'Adobe Italy',
    type: 'interno',
    brandLabel: 'Atelier',
    url: `${LIVE}/atelier/`,
    shot: 'shots/atelier.webp',
    accent: '#C9A96A',
    sections: 7,
    defaultPublished: false,
    tag: {
      en: 'Trilingual EN/IT/FR · the Factory\u2019s own growth plan',
      it: 'Trilingue EN/IT/FR · il piano di crescita della Factory',
    },
    desc: {
      en: 'The Factory presenting itself to Adobe leadership: what it is, what it multiplies, where it could go next.',
      it: 'La Factory che si presenta alla leadership Adobe: cos\u2019\u00e8, cosa moltiplica, dove pu\u00f2 andare.',
    },
  },
  {
    slug: 'eni-orbita',
    name: 'Orbita',
    client: 'Eni',
    type: 'prospettiva',
    brandLabel: 'Eni',
    url: `${LIVE}/eni-orbita/`,
    shot: 'shots/eni.webp',
    accent: '#FFCE00',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '6 chapters · IT · energy',
      it: '6 capitoli · IT · energia',
    },
    desc: {
      en: 'Built for a single conversation with the CIO: the platform question, the trajectories, and the route \u2014 nothing generic.',
      it: 'Costruita per una sola conversazione con il CIO: la domanda sulla piattaforma, le traiettorie e la rotta \u2014 niente di generico.',
    },
  },
  {
    slug: 'mim-alfabeti',
    name: 'Alfabeti',
    client: 'Ministero dell\u2019Istruzione',
    type: 'prospettiva',
    brandLabel: 'MIM',
    url: `${LIVE}/mim-alfabeti/`,
    shot: 'shots/mim.webp',
    accent: '#0066CC',
    sections: 7,
    defaultPublished: false,
    tag: {
      en: '7 chapters · IT · public sector',
      it: '7 capitoli · IT · settore pubblico',
    },
    desc: {
      en: 'Reaching a million people who work in schools: one voice, one journey, and the platform that carries it.',
      it: 'Arrivare a un milione di persone che lavorano nella scuola: una voce, un percorso e la piattaforma che lo regge.',
    },
  },
  {
    slug: 'isybank-momento',
    name: 'Il momento giusto',
    client: 'Isybank',
    type: 'prospettiva',
    brandLabel: 'Isybank',
    url: `${LIVE}/isybank-momento/`,
    shot: 'shots/isybank.webp',
    accent: '#1B99FB',
    sections: 3,
    defaultPublished: false,
    tag: {
      en: '3 chapters · IT · digital-native bank',
      it: '3 capitoli · IT · banca digitale',
    },
    desc: {
      en: 'Short by design \u2014 one question, a handful of ideas, four open questions to end on. Every claim carries its source on the slide.',
      it: 'Corta per scelta \u2014 una domanda, poche idee, quattro domande aperte in chiusura. Ogni affermazione porta la sua fonte sulla slide.',
    },
  },
  {
    slug: 'poste-sei-domande',
    name: 'Sei domande',
    client: 'Poste Italiane',
    type: 'playbook',
    brandLabel: 'Poste Italiane',
    url: `${LIVE}/poste-sei-domande/`,
    shot: 'shots/poste.webp',
    accent: '#0047bb',
    sections: 6,
    defaultPublished: true,
    tag: {
      en: '6 chapters · IT/EN · technical-operational',
      it: '6 capitoli · IT/EN · tecnico-operativa',
    },
    desc: {
      en: 'Six questions an analytics team gets every week: today in Workspace, and from the same week in CX Enterprise Coworker (Adobe Analytics rollout started 2 October 2026; GA still TBD).',
      it: 'Sei domande che un team di analytics riceve ogni settimana: oggi in Workspace, e dalla stessa settimana in CX Enterprise Coworker (rollout su Adobe Analytics avviato il 2 ottobre 2026; GA ancora TBD).',
    },
  },
  {
    slug: 'aperture-email',
    name: 'Aperture',
    client: 'Osservatorio',
    type: 'interno',
    brandLabel: 'Aperture',
    url: `${LIVE}/aperture-email/`,
    shot: 'shots/aperture.webp',
    accent: '#2EE6A6',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: 'Bilingual EN/IT · independent research · vendor-neutral',
      it: 'Bilingue EN/IT · ricerca indipendente · vendor-neutral',
    },
    desc: {
      en: 'Not a pitch: an observatory on tracking inside brand email. Sources are cited, never interpreted, and no Adobe product appears.',
      it: 'Non un pitch: un osservatorio sul tracciamento dentro le email dei brand. Le fonti sono citate, mai interpretate, e non compare nessun prodotto Adobe.',
    },
  },
  {
    slug: 'trenitalia-prospettiva-sales',
    name: 'Dove può arrivare il viaggio',
    client: 'Trenitalia',
    type: 'prospettiva',
    brandLabel: 'Trenitalia',
    url: `${LIVE}/trenitalia-prospettiva-sales/`,
    shot: 'shots/trenitalia-prospettiva-sales.webp',
    accent: '#d91835',
    sections: 7,
    defaultPublished: false,
    tag: {
      en: '7 chapters · IT · Sales Division',
      it: '7 capitoli · IT · Direzione Sales',
    },
    desc: {
      en: 'For the Sales Division: four ideas to grow sales, from AI assistants to travel agencies, each with a product mock-up that opens on demand. Design system read from trenitalia.com.',
      it: 'Per la Direzione Sales: quattro idee per vendere di più, dagli assistenti AI alle agenzie, ciascuna con il mockup del prodotto che si apre a richiesta. Design system letto da trenitalia.com.',
    },
  },
  {
    slug: 'tim-contenuti-su-scala',
    name: 'Una campagna, molti formati',
    client: 'TIM',
    type: 'prospettiva',
    brandLabel: 'TIM',
    url: `${LIVE}/tim-contenuti-su-scala/`,
    shot: 'shots/tim-contenuti-su-scala.webp',
    accent: '#004691',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '4 chapters · IT · scaffold',
      it: '4 capitoli · IT · scaffold',
    },
    desc: {
      en: 'Generated from the «Perspective» skeleton: 4 chapters, a cover and a signature. Copy and design system still come from the brief.',
      it: 'Generata dallo scheletro «Prospettiva»: 4 capitoli, una copertina e una firma. Copy e design system arrivano ancora dal brief.',
    },
  },
  {
    slug: 'intesa-innesto',
    name: 'Dove ci innestiamo',
    client: 'Intesa Sanpaolo',
    type: 'blueprint',
    brandLabel: 'Intesa Sanpaolo',
    url: `${LIVE}/intesa-innesto/`,
    shot: 'shots/intesa-innesto.webp',
    accent: '#258900',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '6 chapters · IT · scaffold',
      it: '6 capitoli · IT · scaffold',
    },
    desc: {
      en: 'Generated from the «Blueprint» skeleton: 6 chapters, a cover and a signature. Copy and design system still come from the brief.',
      it: 'Generata dallo scheletro «Blueprint»: 6 capitoli, una copertina e una firma. Copy e design system arrivano ancora dal brief.',
    },
  },
  {
    slug: 'intesa-esperienza-cliente',
    /* ⚠️ Il nome della CARD è quello del documento, non quello del
       racconto. «Lo stesso mutuo, dai due lati» è il titolo della storia
       di Giulia, che da quando il deck del 5 novembre è stato inglobato
       è uno dei nove capitoli: in vetrina faceva sembrare l'intero
       incontro una storia su un prodotto. */
    name: 'Adobe × Intesa Sanpaolo',
    client: 'Intesa Sanpaolo',
    type: 'storia',
    brandLabel: 'Intesa Sanpaolo',
    url: `${LIVE}/intesa-esperienza-cliente/`,
    shot: 'shots/intesa-esperienza-cliente.webp',
    accent: '#258900',
    sections: 9,
    defaultPublished: false,
    tag: {
      en: '9 chapters · IT · 41 slides',
      it: '9 capitoli · IT · 41 slide',
    },
    desc: {
      en: 'The single document for the 5 November meeting: nine chapters, from Adobe’s positioning to next steps, threaded on Giulia’s path. She is not a customer yet.',
      it: 'Il documento unico dell’incontro del 5 novembre: nove capitoli, dal posizionamento Adobe ai prossimi passi, tenuti insieme dal percorso di Giulia, che vostra cliente non è ancora.',
    },
  },
  {
    slug: 'unipol-cinque-domande',
    name: 'Cinque domande',
    client: 'Unipol',
    type: 'playbook',
    brandLabel: 'Unipol',
    url: `${LIVE}/unipol-cinque-domande/`,
    shot: 'shots/unipol-cinque-domande.webp',
    accent: '#0303f5',
    sections: 8,
    defaultPublished: false,
    tag: {
      en: '8 chapters · IT/EN · owners of the tool',
      it: '8 capitoli · IT/EN · chi possiede lo strumento',
    },
    desc: {
      en: 'Five chapters are the five questions the customer actually asked, each answered «today» and «with Coworker», and every claim marked by source level. An eighth chapter is the live log of the programme.',
      it: 'Cinque capitoli sono le cinque domande che il cliente ha fatto davvero, ognuna risposta «oggi» e «con Coworker», e ogni voce marcata per livello di fonte. Un ottavo capitolo è il registro che cresce a ogni sessione.',
    },
  },
  {
    slug: 'bper-sopra-quello-che-avete',
    name: 'Adobe × BPER',
    client: 'BPER Banca',
    type: 'blueprint',
    brandLabel: 'BPER Banca',
    url: `${LIVE}/bper-sopra-quello-che-avete/`,
    shot: 'shots/bper-sopra-quello-che-avete.webp',
    accent: '#005157',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '6 chapters · IT · scaffold',
      it: '6 capitoli · IT · scaffold',
    },
    desc: {
      en: 'Generated from the «Blueprint» skeleton: 6 chapters, a cover and a signature. Copy and design system still come from the brief.',
      it: 'Generata dallo scheletro «Blueprint»: 6 capitoli, una copertina e una firma. Copy e design system arrivano ancora dal brief.',
    },
  },
  {
    slug: 'trenitalia-ciascuno-conta',
    name: 'Ciascuno conta',
    client: 'Trenitalia',
    type: 'interno',
    brandLabel: 'Trenitalia',
    url: `${LIVE}/trenitalia-ciascuno-conta/`,
    shot: 'shots/trenitalia-ciascuno-conta.webp',
    accent: '#d91835',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '6 chapters · IT · internal',
      it: '6 capitoli · IT · interno',
    },
    desc: {
      en: 'The «Ciascuno conta» path for Trenitalia’s Sales Directorate: a proof on their data, then a working day. Internal layer gated.',
      it: 'Il percorso «Ciascuno conta» per la Direzione Sales di Trenitalia: una prova sui loro dati, poi una giornata di lavoro. Strato interno gated.',
    },
  },
  {
    slug: 'unicredit-coworker-pod',
    name: 'Da dove partiamo',
    client: 'UniCredit',
    type: 'playbook',
    brandLabel: 'UniCredit',
    url: `${LIVE}/unicredit-coworker-pod/`,
    shot: 'shots/unicredit-coworker-pod.webp',
    accent: '#007a91',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '4 chapters · IT · internal draft',
      it: '4 capitoli · IT · bozza interna',
    },
    desc: {
      en: 'Working session on Coworker over Adobe Analytics and Adobe Target: the whole Customer POD on one map, then a deep dive on each.',
      it: 'Sessione di lavoro su Coworker con Adobe Analytics e Adobe Target: tutto il Customer POD su una mappa, poi un approfondimento per ciascuno.',
    },
  },
  {
    slug: 'insalute-assicurato',
    name: 'Dalla parte dell\'assicurato',
    client: 'InSalute Servizi',
    type: 'prospettiva',
    brandLabel: 'InSalute Servizi',
    url: `${LIVE}/insalute-assicurato/`,
    shot: 'shots/insalute-assicurato.webp',
    accent: '#4c6aac',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '4 chapters · IT · first meeting',
      it: '4 capitoli · IT · primo incontro',
    },
    desc: {
      en: 'A first meeting with a health-benefits administrator: who we are, two customer stories, three ideas to discuss and the questions to get to know them. Built to become the team’s editable PowerPoint.',
      it: 'Un primo incontro con un gestore di prestazioni sanitarie: chi siamo, due storie di clienti, tre idee da discutere e le domande per conoscerli. Nata per diventare il PowerPoint modificabile del team.',
    },
  },
  {
    slug: 'axa-quando-serve',
    name: 'Quando serve',
    client: 'AXA Italia',
    type: 'storia',
    brandLabel: 'AXA Italia',
    url: `${LIVE}/axa-quando-serve/`,
    shot: 'shots/axa-quando-serve.webp',
    accent: '#00008f',
    sections: 6,
    defaultPublished: false,
    tag: {
      en: '3 acts · IT · draft',
      it: '3 atti · IT · bozza',
    },
    desc: {
      en: 'A customer, her daughter and a dream, in three acts built on the TV campaign: the promise, the test of the claim, the promise kept. It ends with five doors to choose from.',
      it: 'Una cliente, sua figlia e un sogno, in tre atti costruiti sulla campagna TV: la promessa, la prova del sinistro, la promessa mantenuta. Finisce con cinque porte da scegliere.',
    },
  },
];

/** Le experience mostrate quando lo stato remoto non è leggibile (fail-closed). */
export const DEFAULT_PUBLISHED = EXPERIENCES.filter((e) => e.defaultPublished);

/** Number of live, deployed experiences — il set di default, non il registry intero. */
export const EXPERIENCE_COUNT = DEFAULT_PUBLISHED.length;

/**
 * Le experience nate da materiale di preparazione riservato. Non stanno in
 * vetrina e NON vengono renderizzate nel markup statico di una pagina pubblica:
 * se la Console le pubblica, la vetrina costruisce la card a runtime dai dati
 * che il backend restituisce. Qui serve solo il conteggio.
 */
export const RESERVED_COUNT = EXPERIENCES.length - EXPERIENCE_COUNT;

/** Le experience cliente pubblicate per difetto (co-brand da dichiarare). */
export const PUBLISHED_CLIENT = DEFAULT_PUBLISHED.filter((e) => e.type !== 'interno');

/** Sum of all sections across the published portfolio. */
export const TOTAL_SECTIONS = DEFAULT_PUBLISHED.reduce((n, e) => n + e.sections, 0);

/** Spelled-out English number for small counts (bilingual prose fallback). */
const EN_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** Spelled-out Italian number for small counts. */
const IT_WORDS = ['zero', 'una', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici'];

/**
 * Spell out a count in both languages, capitalised (e.g. 4 → "Four" / "Quattro").
 * Falls back to digits above the lookup range.
 */
export function spellCount(n: number): { en: string; it: string } {
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return {
    en: n < EN_WORDS.length ? cap(EN_WORDS[n]) : String(n),
    it: n < IT_WORDS.length ? cap(IT_WORDS[n]) : String(n),
  };
}
