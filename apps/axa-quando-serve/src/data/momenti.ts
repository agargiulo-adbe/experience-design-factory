/**
 * La storia di Elena — fonte UNICA (ruota, atti, porte).
 *
 * ── PERCHÉ TRE ATTI, E PERCHÉ LA CAMPAGNA (3 dic 2026, seconda stesura) ─
 * La prima stesura era una sequenza di sette passi uguali: nessun desiderio,
 * nessun rischio, due spezzoni (un imbuto di marketing e un sinistro) senza un
 * legame di causa. Qui la storia ha una spina:
 *
 *   ATTO I    LA PROMESSA           lo spot «Il futuro inizia dai nostri sogni»
 *                                   accende il sogno della figlia, Elena apre un
 *                                   piano di risparmio;
 *   ATTO II   LA PROVA              il guasto arriva sulla strada del corso di
 *                                   cucina: lì si vede se la promessa regge;
 *   ATTO III  LA PROMESSA MANTENUTA il sinistro chiuso bene diventa fiducia, la
 *                                   fiducia fa crescere il piano. Il giro si chiude
 *                                   per una ragione, non per geometria.
 *
 * Chi deve uscire convinta è la direzione Customer e Comunicazione: la sua
 * campagna è la spina, citata a voce e MAI proiettata (è creatività loro e della
 * loro agenzia). Fonte: comunicato AXA del 9 nov 2026, ondata dal 9 al 29 nov,
 * spot da 15″ della bambina che diventa chef.
 * ⚠️ A ridosso del 20 gen 2027 si verifica che cosa è in onda.
 *
 * ── TRE COSE CHE LA STORIA NON DICE ───────────────────────────────────
 *  · che manca la personalizzazione: sul sito c'è Medallia (codice di axa.it);
 *  · che l'AI nel contact center è nuova: l'hanno, premiata (nov 2025);
 *  · che Marketing Cloud va sostituito: è una scelta della direzione in sala.
 *
 * Nomi di prodotto verificati il 3 dic 2026 (fonti interne + Experience League).
 * Il contact center è GIÀ LORO (Salesforce Service Cloud, premiato): all'8:14 nessun
 * prodotto Adobe, e CJA ne legge i dati via il connettore Service Cloud (sorgente,
 * documentato). La prima stesura metteva «AEP porta il contesto nel loro Salesforce»:
 * il connettore documentato è in ENTRATA, non verso la scrivania dell'operatore.
 * Correzione del consulente di soluzione, 11 dic 2026.
 *
 * Il 03 racconta lo STITCHING (proposta del commerciale, 11 dic 2026): Elena guarda
 * il sito da anonima dopo l'annuncio, entra nell'area clienti e quella navigazione si
 * unisce al profilo che AXA ha già. Meccanismo documentato su Experience League:
 * «Identity Service linking logic» (ECID anonimo + CRM ID al login) e «Getting started
 * with Real-Time CDP» («Two identities are merged»). L'assistente AI NON compare fra i
 * canali della scheda: una domanda fatta a un'AI esterna AXA non la vede.
 *
 * ── LA COERENZA DELLA STORIA (giro E2E del 12 dic 2026, owner) ───────
 *  · UN ANNO VERO: novembre (spot in onda dal 9 al 29 nov, CS AXA 9 nov 2026) →
 *    il sabato dopo in agenzia → febbraio il sinistro → marzo a sinistro chiuso →
 *    novembre la campagna successiva (le ondate sono ricorrenti: mar, lug, nov 2026).
 *    Prima i sette momenti stavano in sei settimane sotto un titolo che diceva «un anno».
 *  · IL CORSO DI CUCINA esiste prima: Marta lo fa il sabato (slide di Elena). È il
 *    presente; la scuola per cui si risparmia è il futuro. Prima compariva solo all'8:10
 *    di un lunedì, l'ora della scuola.
 *  · UN SINISTRO, NON UN GUASTO: un tamponamento. Un guasto si chiude con l'assistenza
 *    stradale, senza denuncia, perizia né liquidazione. Con l'indennizzo diretto la
 *    liquida la sua compagnia.
 *  · «LA DENUNCIA SI PERDE» è il difetto vero, dalle recensioni negative di My AXA su
 *    App Store (passando a un'altra app per una foto, la denuncia si perde): non si
 *    ammorbidisce. Fonte: docs/AXA/fonti/ricerca-pubblica_20261203.md.
 *  · JOURNEY OPTIMIZER SI VEDE AGIRE: la denuncia persa fa partire «Ti chiamiamo noi?».
 *  · IL 05 È DEL CLIENTE: nessun prodotto Adobe al telefono. CJA legge dopo, e sta al 07.
 *  · L'OFFERTA TRATTENUTA al 06 è l'aumento del piano per Marta (Elena ha già la casa
 *    assicurata): è la stessa che l'agente porta al 07, e il terzo atto nasce dal secondo.
 *  · LA MISURA HA DUE LIVELLI: lo spot e le risposte AI si misurano sulla campagna, in
 *    aggregato (nessuno sa se Elena ha visto lo spot, e l'AI esterna AXA non la vede);
 *    il percorso di Elena parte dal primo clic.
 *
 * AEM (Assets, Sites, Forms) NON compare nelle slide: entra a domanda, e il sito
 * italiano è su Liferay. La riga «Il filo» per ogni momento sta nel dossier.
 */

export type Atto = 'promessa' | 'prova' | 'mantenuta';
export type Porta = 'trovare' | 'contenuti' | 'conoscere' | 'sinistro' | 'misura';

export interface Momento {
  n: string;
  atto: Atto;
  porta: Porta;
  quando: { it: string; en: string };
  short: { it: string; en: string };
  canale: { it: string; en: string };
  elena: { it: string; en: string };
  axa: { it: string; en: string };
  /** Il prodotto Adobe del momento. Assente dove il momento è del cliente (05: il contact center è suo). */
  prodotto?: string;
  /** Che cosa fa il prodotto, in quattro parole: la pillola sola era un nome senza verbo. */
  funzione?: { it: string; en: string };
}

export const ATTI: Record<Atto, { n: string; it: string; en: string }> = {
  promessa: { n: 'I', it: 'La promessa', en: 'The promise' },
  prova: { n: 'II', it: 'La prova', en: 'The test' },
  mantenuta: { n: 'III', it: 'La promessa mantenuta', en: 'The promise kept' },
};

export const MOMENTI: Momento[] = [
  {
    n: '01', atto: 'promessa', porta: 'trovare',
    quando: { it: 'Novembre, una sera dopo lo spot', en: 'November, one evening after the ad' },
    short: { it: 'Chiede all’AI', en: 'Asks AI' },
    canale: { it: 'Assistente AI', en: 'AI assistant' },
    elena: { it: 'Chiede a un assistente AI. Nella risposta c’è AXA', en: 'She asks an AI assistant. AXA is in the answer' },
    axa: { it: 'AXA vede in quali risposte dell’AI compare, e scrive i contenuti per esserci dove manca', en: 'AXA sees which AI answers mention it, and writes the content to show up where it is missing' },
    prodotto: 'Adobe Brand Visibility',
    funzione: { it: 'Presenza nelle risposte AI', en: 'Presence in AI answers' },
  },
  {
    n: '02', atto: 'promessa', porta: 'contenuti',
    quando: { it: 'Il mattino dopo, sul telefono', en: 'The next morning, on her phone' },
    short: { it: 'Vede l’annuncio', en: 'Sees the ad' },
    canale: { it: 'Social', en: 'Social' },
    elena: { it: 'Vede un annuncio per i genitori di Milano e lo apre', en: 'She sees an ad for parents in Milan and opens it' },
    axa: { it: 'Una variante della campagna per ogni pubblico, controllata sul marchio', en: 'A campaign variant for every audience, checked against the brand' },
    prodotto: 'GenStudio for Performance Marketing',
    funzione: { it: 'Varianti di campagna sul marchio', en: 'On-brand campaign variants' },
  },
  {
    n: '03', atto: 'promessa', porta: 'conoscere',
    quando: { it: 'Il sabato dopo, in agenzia', en: 'The following Saturday, at the agency' },
    short: { it: 'Apre il piano', en: 'Opens the plan' },
    canale: { it: 'Agenzia', en: 'Agency' },
    elena: { it: 'In agenzia l’agente sa già che cosa cercava. Insieme aprono un piano per Marta', en: 'At the agency, the agent already knows what she was looking for. Together they open a plan for Marta' },
    axa: { it: 'Quello che ha guardato da anonima si unisce al suo profilo appena entra nell’area clienti', en: 'What she browsed anonymously joins her profile the moment she logs in' },
    prodotto: 'Real-Time CDP',
    funzione: { it: 'Da anonima a un profilo solo', en: 'From anonymous to one profile' },
  },
  {
    n: '04', atto: 'prova', porta: 'sinistro',
    quando: { it: 'Febbraio, un sabato alle 9:10', en: 'February, a Saturday at 9:10' },
    short: { it: 'Viene tamponata', en: 'Rear-ended' },
    canale: { it: 'App', en: 'App' },
    elena: { it: 'Un’auto la tampona. Apre la denuncia nell’app, esce per una foto e la denuncia si perde', en: 'A car rear-ends her. She starts the claim in the app, leaves to take a photo and the claim is lost' },
    axa: { it: 'La denuncia persa è un segnale: subito le arriva «Ti chiamiamo noi?»', en: 'The lost claim is a signal: she gets “Shall we call you?” straight away' },
    prodotto: 'Adobe Journey Optimizer',
    funzione: { it: 'Percorsi che partono da un segnale', en: 'Journeys triggered by a signal' },
  },
  {
    n: '05', atto: 'prova', porta: 'sinistro',
    quando: { it: 'Alle 9:14, al telefono', en: 'At 9:14, on the phone' },
    short: { it: 'La richiamano', en: 'Gets a call' },
    canale: { it: 'Telefono', en: 'Phone' },
    elena: { it: 'Tocca «sì». L’operatrice che la chiama sa già dove si era fermata. Il carro attrezzi arriva in mezz’ora', en: 'She taps “yes”. The agent who calls already knows where she stopped. The tow truck is there in half an hour' },
    axa: { it: 'La chiamata è del vostro contact center, con la denuncia a metà già sullo schermo', en: 'The call comes from your own contact centre, with the half-finished claim already on screen' },
  },
  {
    n: '06', atto: 'prova', porta: 'sinistro',
    quando: { it: 'I dieci giorni dopo', en: 'The ten days after' },
    short: { it: 'Segue il sinistro', en: 'Follows the claim' },
    canale: { it: 'Notifiche', en: 'Notifications' },
    elena: { it: 'Sa sempre a che punto è il sinistro, e finché è aperto non riceve offerte', en: 'She always knows where the claim stands, and gets no offers while it is open' },
    axa: { it: 'Un avviso a ogni passaggio, e i messaggi commerciali fermi finché il sinistro è aperto', en: 'A notice at every step, and sales messages on hold while the claim is open' },
    prodotto: 'Adobe Journey Optimizer',
    funzione: { it: 'Avvisi e regole sui messaggi', en: 'Notices and message rules' },
  },
  {
    n: '07', atto: 'mantenuta', porta: 'misura',
    quando: { it: 'Marzo, a sinistro chiuso', en: 'March, with the claim closed' },
    short: { it: 'Aumenta il piano', en: 'Grows the plan' },
    canale: { it: 'Agenzia', en: 'Agency' },
    elena: { it: 'L’agente la chiama con la proposta rimasta in attesa. Elena aumenta il piano per Marta', en: 'The agent calls with the proposal that was on hold. Elena grows Marta’s plan' },
    axa: { it: 'Il percorso di Elena in una vista sola, dal primo clic alla liquidazione, e quanto ha contato lo spot', en: 'Elena’s journey in one view, from first click to settlement, and how much the ad counted' },
    prodotto: 'Customer Journey Analytics',
    funzione: { it: 'Il percorso su tutti i canali', en: 'The journey across every channel' },
  },
];

/** Le cinque porte del finale: dove la direzione vuole andare più a fondo. */
export const PORTE: { k: Porta; it: string; en: string; q: { it: string; en: string }; prodotti: string; href: string }[] = [
  { k: 'trovare', it: 'Farsi trovare', en: 'Being found', q: { it: 'Dove AXA compare nelle risposte AI', en: 'Where AXA appears in AI answers' }, prodotti: 'Adobe Brand Visibility', href: 'promessa/#slide-m-01' },
  { k: 'contenuti', it: 'La campagna su misura', en: 'The campaign, tailored', q: { it: 'Una variante per ogni pubblico', en: 'A variant for every audience' }, prodotti: 'GenStudio · Firefly', href: 'promessa/#slide-m-02' },
  { k: 'conoscere', it: 'Conoscere il cliente', en: 'Knowing the customer', q: { it: 'Un profilo per chi lo incontra', en: 'One profile for whoever meets them' }, prodotti: 'Real-Time CDP', href: 'promessa/#slide-m-03' },
  { k: 'sinistro', it: 'Il sinistro', en: 'The claim', q: { it: 'Dalla denuncia alla liquidazione', en: 'From claim to settlement' }, prodotti: 'Customer Journey Analytics · Journey Optimizer', href: 'prova/#slide-minuti' },
  { k: 'misura', it: 'La misura', en: 'Measurement', q: { it: 'Che cosa ha reso, e perché', en: 'What paid off, and why' }, prodotti: 'Customer Journey Analytics · Marketing Campaign Analytics · Coworker', href: 'mantenuta/#slide-m-07' },
];
