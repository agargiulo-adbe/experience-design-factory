/**
 * LA SINTESI — fonte unica dell'exec summary (`/exec/`) e dell'intro per il telefono
 * (`/breve/`). 15 dic 2026.
 *
 * Il contenuto viene dalla lavagna del 9 dic 2026: che cos'è la Factory, le quattro forme
 * di deliverable, i due livelli (core / edit) e il piano a quattro wave, CONCORDATO con la
 * responsabile dell'owner. Le due pagine importano da qui e non riscrivono a mano: se una
 * cosa cambia, cambia qui (regola `taglio-corto-stessa-fonte`).
 *
 * ⚠️ Repo e URL pubblici: nessun nome di persona. Le persone della Wave 1 sono «il team di
 * progetto»; la responsabile che ha concordato il piano non si nomina.
 * ⚠️ Non è un taglio del deck lungo: il capitolo «The plan» porta ancora il piano di
 * settembre (M1/M2/M3, decisione al 31 ott 2026). Va riallineato a parte.
 */
import { EXPERIENCE_TYPES, type ExperienceType } from '@edf/core/data/experienceTypes';
import { coda } from '../utils/coda';

export type Lang = 'en' | 'it' | 'fr';
export type Tri = Record<Lang, string>;

/**
 * I numeri, contati il 15 dic 2026 su ciò che il deploy pubblica come deck per un cliente:
 * diciannove experience (le diciotto del registro dello showcase non «interne» più Intesa
 * «Su scala umana»; Intesa «Dopo la firma» e MEF pubblicano solo un dossier e non contano),
 * per sedici clienti distinti del registro. Il primo commit è del 15 giu 2026. Si ricontano
 * prima di cambiarli, e l'elenco vero è `PARETE` qui sotto.
 */
export const NUMERI: { n: string; label: Tri }[] = [
  { n: '19', label: { en: 'experiences built for customers', it: 'experience costruite per clienti', fr: 'expériences construites pour des clients' } },
  { n: '16', label: { en: 'organisations, from banks to ministries', it: 'organizzazioni, dalle banche ai ministeri', fr: 'organisations, des banques aux ministères' } },
  { n: '6', label: { en: 'months since the first one', it: 'mesi dalla prima', fr: 'mois depuis la première' } },
];

export const NOME = 'Experience Design Factory';

export const COPERTINA_SOTTO: Tri = {
  en: 'Each one built for a real opportunity, all on the same engine.',
  it: 'Ognuna costruita per un’opportunità vera, tutte sullo stesso motore.',
  fr: 'Chacune construite pour une vraie opportunité, toutes sur le même moteur.',
};

export const COSA = {
  titolo: {
    en: 'Every opportunity gets an experience made for that customer.',
    it: 'Ogni opportunità ha un’experience fatta per quel cliente.',
    fr: 'Chaque opportunité a son expérience, faite pour ce client.',
  } as Tri,
  /* La seconda slide: dove nasce, che cosa ne ha il cliente, che cosa ne tiene Adobe. */
  dove: {
    en: 'One shared place where Adobe teams build them together.',
    it: 'Un posto condiviso, dove i team Adobe le costruiscono insieme.',
    fr: 'Un lieu partagé où les équipes Adobe les construisent ensemble.',
  } as Tri,
  perche: {
    en: 'Adobe’s stories land harder, and open the next sale.',
    it: 'Le storie Adobe arrivano meglio, e aprono la vendita successiva.',
    fr: 'Les histoires Adobe portent mieux, et ouvrent la vente suivante.',
  } as Tri,
  ancore: [
    {
      k: { en: 'The customer gets', it: 'Il cliente riceve', fr: 'Le client reçoit' } as Tri,
      v: { en: 'An interactive page to browse and forward', it: 'Una pagina interattiva, da sfogliare e girare', fr: 'Une page interactive, à parcourir et transmettre' } as Tri,
    },
    {
      k: { en: 'Adobe keeps', it: 'Adobe tiene', fr: 'Adobe garde' } as Tri,
      v: { en: 'A repository the next one starts from', it: 'Un repository da cui parte la successiva', fr: 'Un référentiel d’où part la suivante' } as Tri,
    },
  ],
};

/** Le quattro forme: la tassonomia del motore, che è la lista «4 possible deliverables» della lavagna. */
export interface Forma {
  tipo: ExperienceType;
  label: Tri;
  domanda: Tri;
  perChi: Tri;
  esempi: string[];
}

const T = EXPERIENCE_TYPES;
export const FORME: Forma[] = [
  {
    tipo: 'prospettiva',
    label: { en: T.prospettiva.label.en, it: T.prospettiva.label.it, fr: 'Perspective' },
    domanda: { en: T.prospettiva.question.en, it: T.prospettiva.question.it, fr: 'Jusqu’où pourrions-nous aller ?' },
    perChi: { en: 'A vision for the C-level', it: 'Una visione per il C-level', fr: 'Une vision pour le comité de direction' },
    esempi: ['Trenitalia', 'Eni', 'TIM'],
  },
  {
    tipo: 'storia',
    label: { en: T.storia.label.en, it: T.storia.label.it, fr: 'Histoire client' },
    domanda: { en: T.storia.question.en, it: T.storia.question.it, fr: 'Comment cela fonctionnerait pour l’un de nos clients ?' },
    perChi: { en: 'A customer story for business and marketing', it: 'Una storia per business e marketing', fr: 'Une histoire pour le métier et le marketing' },
    esempi: ['UniCredit', 'AXA', 'Max Mara'],
  },
  {
    tipo: 'blueprint',
    label: { en: T.blueprint.label.en, it: T.blueprint.label.it, fr: 'Blueprint' },
    domanda: { en: T.blueprint.question.en, it: T.blueprint.question.it, fr: 'Comment cela se raccorde à ce que nous avons ?' },
    perChi: { en: 'The architecture, for CDO and CIO', it: 'L’architettura, per CDO e CIO', fr: 'L’architecture, pour le CDO et le DSI' },
    esempi: ['FS', 'BPER', 'Agos'],
  },
  {
    tipo: 'playbook',
    label: { en: T.playbook.label.en, it: T.playbook.label.it, fr: 'Playbook' },
    domanda: { en: T.playbook.question.en, it: T.playbook.question.it, fr: 'Comment l’utiliser dès lundi ?' },
    perChi: { en: 'Hands-on, for whoever owns the tool', it: 'Operativo, per chi possiede lo strumento', fr: 'Opérationnel, pour qui possède l’outil' },
    esempi: ['Poste Italiane', 'Unipol', 'UniCredit'],
  },
];

/** I due livelli della lavagna: il core (chi definisce) e l'edit (aperto a tutti). */
export const LIVELLI: { chiave: 'core' | 'edit'; nome: Tri; chi: Tri; cosa: Tri[] }[] = [
  {
    chiave: 'core',
    nome: { en: 'The core', it: 'Il core', fr: 'Le socle' },
    chi: { en: 'Solution specialists and solution consultants', it: 'Solution specialist e solution consultant', fr: 'Solution specialists et solution consultants' },
    cosa: [
      { en: 'Write the skills', it: 'Scrivono le skill', fr: 'Écrivent les skills' },
      { en: 'Define the four forms', it: 'Definiscono le quattro forme', fr: 'Définissent les quatre formes' },
      { en: 'Extend them when a deal needs it', it: 'Le estendono quando serve', fr: 'Les étendent quand il le faut' },
    ],
  },
  {
    chiave: 'edit',
    nome: { en: 'The edit', it: 'L’edit', fr: 'L’édition' },
    chi: { en: 'Every account executive', it: 'Ogni account executive', fr: 'Chaque account executive' },
    cosa: [
      { en: 'Adjust the text', it: 'Adattano i testi', fr: 'Ajustent les textes' },
      { en: 'Edit or drop slides', it: 'Cambiano o tolgono slide', fr: 'Modifient ou retirent des slides' },
      { en: 'Swap the images', it: 'Sistemano le immagini', fr: 'Ajustent les images' },
    ],
  },
];

/** Il piano concordato. Tempi solo dove la lavagna li dà; il resto si fissa dopo la Wave 2. */
export interface Wave {
  n: number;
  nome: Tri;
  chi: Tri;
  durata: Tri | null;
  obiettivo: Tri;
}
export const WAVE: Wave[] = [
  {
    n: 1,
    nome: { en: 'Foundation', it: 'Fondamenta', fr: 'Fondations' },
    chi: { en: 'The project team', it: 'Il team di progetto', fr: 'L’équipe projet' },
    durata: { en: '2 weeks', it: '2 settimane', fr: '2 semaines' },
    obiettivo: { en: 'Set-up, and the team enabled', it: 'Set-up, e il team abilitato', fr: 'Mise en place, et l’équipe formée' },
  },
  {
    n: 2,
    nome: { en: 'First sellers', it: 'Primi venditori', fr: 'Premiers vendeurs' },
    chi: { en: '3 account executives and their manager', it: '3 account executive e il loro manager', fr: '3 account executives et leur manager' },
    durata: { en: '1.5 months', it: '1,5 mesi', fr: '1,5 mois' },
    obiettivo: { en: 'Sellers who build on their own', it: 'Venditori che la usano da soli', fr: 'Des vendeurs autonomes' },
  },
  {
    n: 3,
    nome: { en: 'Specialists', it: 'Specialisti', fr: 'Spécialistes' },
    chi: { en: 'Solution specialists and consultants at scale', it: 'Solution specialist e consultant in scala', fr: 'Solution specialists et consultants à l’échelle' },
    durata: null,
    obiettivo: { en: 'Test, and adjust', it: 'Provare e correggere', fr: 'Tester, puis ajuster' },
  },
  {
    n: 4,
    nome: { en: 'Every seller', it: 'Tutta la rete', fr: 'Tout le réseau' },
    chi: { en: 'All account executives', it: 'Tutti gli account executive', fr: 'Tous les account executives' },
    durata: null,
    obiettivo: { en: 'Open to the whole sales force', it: 'Aperta a tutta la rete vendita', fr: 'Ouverte à toute la force de vente' },
  },
];

export const PIANO = {
  occhiello: { en: 'The agreed plan', it: 'Il piano concordato', fr: 'Le plan convenu' } as Tri,
  titolo: {
    en: 'Four waves, from the project team to every seller.',
    it: 'Quattro wave, dal team di progetto a tutta la rete.',
    fr: 'Quatre vagues, de l’équipe projet à tout le réseau.',
  } as Tri,
  daFissare: { en: 'timing set after wave 2', it: 'tempi fissati dopo la wave 2', fr: 'calendrier fixé après la vague 2' } as Tri,
};

/** La chiusura: la sola frase che chiude, in un posto solo. */
export const CHIUSA = {
  titolo: {
    en: 'It starts with wave\u00a01: two weeks to set up and enable the project team.',
    it: 'Si parte dalla wave\u00a01: due settimane per il set-up e per abilitare il team di progetto.',
    fr: 'Tout commence par la vague\u00a01\u00a0: deux semaines pour la mise en place et la formation de l’équipe projet.',
  } as Tri,
};

/** I due livelli convergono qui: un repository solo, da cui esce la pagina per il cliente. */
export const MOTORE = {
  titolo: {
    en: 'Specialists set the rules, every seller adapts.',
    it: 'Gli specialisti fissano le regole, ogni venditore adatta.',
    fr: 'Les spécialistes fixent les règles, chaque vendeur adapte.',
  } as Tri,
  centro: { en: 'One shared repository', it: 'Un repository comune', fr: 'Un référentiel commun' } as Tri,
};

export const FORME_TITOLO: Tri = {
  en: 'Four forms, one for each question a customer asks.',
  it: 'Quattro forme, una per ogni domanda del cliente.',
  fr: 'Quatre formes, une pour chaque question du client.',
};

/**
 * LA PARETE — le diciannove copertine vere, catturate il 15 dic 2026 dalle build locali
 * (`src/assets/parete/<slug>.jpg`, 1280×720, chrome del deck nascosto). `link` solo dove
 * l'experience è pubblicata di default sullo showcase (`defaultPublished`): le altre si
 * vedono e non si aprono da qui.
 */
export interface Copertina { slug: string; cliente: string; titolo: string; tipo: ExperienceType; link: boolean }
export const PARETE: Copertina[] = [
  { slug: 'trenitalia-prospettiva-sales', cliente: 'Trenitalia', titolo: 'Dove può arrivare il viaggio', tipo: 'prospettiva', link: false },
  { slug: 'unicredit-engagement', cliente: 'UniCredit', titolo: 'Engagement Unlimited', tipo: 'storia', link: true },
  { slug: 'trenitalia-connessioni', cliente: 'FS Group', titolo: 'Connessioni Intelligenti', tipo: 'blueprint', link: true },
  { slug: 'poste-sei-domande', cliente: 'Poste Italiane', titolo: 'Sei domande', tipo: 'playbook', link: true },
  { slug: 'eni-orbita', cliente: 'Eni', titolo: 'Orbita', tipo: 'prospettiva', link: false },
  { slug: 'axa-quando-serve', cliente: 'AXA Italia', titolo: 'Quando serve', tipo: 'storia', link: false },
  { slug: 'bper-sopra-quello-che-avete', cliente: 'BPER Banca', titolo: 'Sopra quello che avete', tipo: 'blueprint', link: false },
  { slug: 'unipol-cinque-domande', cliente: 'Unipol', titolo: 'Cinque domande', tipo: 'playbook', link: false },
  { slug: 'tim-contenuti-su-scala', cliente: 'TIM', titolo: 'Una campagna, molti formati', tipo: 'prospettiva', link: false },
  { slug: 'generazioni-maxmara', cliente: 'Max Mara', titolo: 'Generazioni', tipo: 'storia', link: true },
  { slug: 'agos-trait-dunion', cliente: 'Agos', titolo: 'Trait d’Union', tipo: 'blueprint', link: true },
  { slug: 'unicredit-coworker-pod', cliente: 'UniCredit', titolo: 'Da dove partiamo', tipo: 'playbook', link: false },
  { slug: 'intesa-scala-umana', cliente: 'Intesa Sanpaolo', titolo: 'Su scala umana', tipo: 'prospettiva', link: false },
  { slug: 'intesa-esperienza-cliente', cliente: 'Intesa Sanpaolo', titolo: 'Adobe × Intesa Sanpaolo', tipo: 'storia', link: false },
  { slug: 'ferrari-racing', cliente: 'Ferrari Racing', titolo: 'Pole Position', tipo: 'blueprint', link: true },
  { slug: 'isybank-momento', cliente: 'Isybank', titolo: 'Il momento giusto', tipo: 'prospettiva', link: false },
  { slug: 'intesa-innesto', cliente: 'Intesa Sanpaolo', titolo: 'Dove ci innestiamo', tipo: 'blueprint', link: false },
  { slug: 'mim-alfabeti', cliente: 'Ministero dell’Istruzione e del Merito', titolo: 'La voce del Ministero', tipo: 'prospettiva', link: false },
  { slug: 'insalute-assicurato', cliente: 'InSalute Servizi', titolo: 'Dalla parte dell’assicurato', tipo: 'prospettiva', link: false },
];

export const LIVE = 'https://agargiulo-adbe.github.io/experience-design-factory';

export const pick = (t: Tri, l: Lang) => t[l];

/* Gli a capo (audit:wrap): una parola di servizio non resta appesa a fine riga. Si lega
   alla parola che segue con uno spazio unificatore, una volta qui per tutti i testi
   delle due pagine. Solo la coppia, mai la frase intera, se no la riga non va più a capo. */
const SERVIZIO = /(^|\s)(a|an|the|and|or|of|for|to|in|on|at|by|with|from|it|I|its|e|o|di|da|con|per|su|il|lo|la|i|gli|le|un|una|uno|che|al|del|dal|nel|et|ou|de|du|des|les|pour|à|en|une|au|aux|par|sur|qui) (?=\S)/g;
const legaSolo = (s: string) => s.replace(SERVIZIO, (_m, pre, w) => `${pre}${w}\u00a0`);
/* La coda (ultimi gruppi inseparabili) solo sui titoli e sulle frasi: in un'etichetta
   dentro una colonna stretta tre parole inseparabili sbordano (check `c`). */
const lega = (s: string) => coda(legaSolo(s));
function legaTutto<T>(v: T, conCoda = true): T {
  if (typeof v === 'string') return (conCoda ? lega(v) : legaSolo(v)) as T;
  if (Array.isArray(v)) return v.map((x) => legaTutto(x, conCoda)) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'tipo' ? x : legaTutto(x, conCoda)])) as T;
  return v;
}
for (const o of [COSA, MOTORE, PIANO, CHIUSA, FORME_TITOLO, COPERTINA_SOTTO]) Object.assign(o, legaTutto(o));
NUMERI.forEach((n, i) => { NUMERI[i] = legaTutto(n, false); });
FORME.forEach((f, i) => { FORME[i] = legaTutto(f, false); });
LIVELLI.forEach((l, i) => { LIVELLI[i] = { ...legaTutto(l, false), chiave: l.chiave }; });
WAVE.forEach((w, i) => { WAVE[i] = { ...legaTutto(w, false), n: w.n }; });
