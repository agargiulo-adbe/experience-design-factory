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
  prodotto: string;
  /** Che cosa fa il prodotto, in quattro parole: la pillola sola era un nome senza verbo. */
  funzione: { it: string; en: string };
}

export const ATTI: Record<Atto, { n: string; it: string; en: string }> = {
  promessa: { n: 'I', it: 'La promessa', en: 'The promise' },
  prova: { n: 'II', it: 'La prova', en: 'The test' },
  mantenuta: { n: 'III', it: 'La promessa mantenuta', en: 'The promise kept' },
};

export const MOMENTI: Momento[] = [
  {
    n: '01', atto: 'promessa', porta: 'trovare',
    quando: { it: 'Una sera, dopo lo spot', en: 'One evening, after the ad' },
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
    elena: { it: 'Vede un annuncio per i genitori di Milano, nel tono dello spot', en: 'She sees an ad for parents in Milan, in the tone of the TV spot' },
    axa: { it: 'Una variante della campagna per ogni pubblico, controllata sul marchio', en: 'A campaign variant for every audience, checked against the brand' },
    prodotto: 'GenStudio for Performance Marketing',
    funzione: { it: 'Varianti di campagna sul marchio', en: 'On-brand campaign variants' },
  },
  {
    n: '03', atto: 'promessa', porta: 'conoscere',
    quando: { it: 'Sabato, in agenzia', en: 'Saturday, at the agency' },
    short: { it: 'Apre il piano', en: 'Opens the plan' },
    canale: { it: 'Agenzia', en: 'Agency' },
    elena: { it: 'L’agente sa già chi è e che cosa cercava. Insieme aprono un piano per Marta', en: 'The agent already knows who she is and what she looked for. They open a savings plan for Marta' },
    axa: { it: 'Quello che ha guardato da anonima si unisce al suo profilo appena entra nell’area clienti', en: 'What she browsed anonymously joins her profile the moment she logs in' },
    prodotto: 'Real-Time CDP',
    funzione: { it: 'Da anonima a un profilo solo', en: 'From anonymous to one profile' },
  },
  {
    n: '04', atto: 'prova', porta: 'sinistro',
    quando: { it: 'Lunedì, 8:10, verso il corso di cucina', en: 'Monday, 8:10, on the way to cooking class' },
    short: { it: 'L’auto si ferma', en: 'The car stops' },
    canale: { it: 'App', en: 'App' },
    elena: { it: 'L’auto si ferma. Apre la denuncia nell’app, esce per una foto e la lascia a metà', en: 'The car breaks down. She starts the claim in the app, leaves to take a photo and never finishes it' },
    axa: { it: 'La denuncia interrotta è un segnale: l’assistenza parte da lì', en: 'The abandoned claim is a signal: assistance starts there' },
    prodotto: 'Adobe Journey Optimizer',
    funzione: { it: 'Percorsi che partono da un segnale', en: 'Journeys triggered by a signal' },
  },
  {
    n: '05', atto: 'prova', porta: 'sinistro',
    quando: { it: 'Alle 8:14, al telefono', en: 'At 8:14, on the phone' },
    short: { it: 'Chiama', en: 'Calls' },
    canale: { it: 'Telefono', en: 'Phone' },
    elena: { it: 'L’operatrice sa già dove si era fermata. Il carro attrezzi parte', en: 'The agent already knows where she stopped. The tow truck is on its way' },
    axa: { it: 'Il contact center è già vostro. CJA ne legge i dati accanto a quelli di app e sito', en: 'The contact centre is already yours. CJA reads its data alongside the app and the site' },
    prodotto: 'Customer Journey Analytics',
    funzione: { it: 'Il percorso su tutti i canali', en: 'The journey across every channel' },
  },
  {
    n: '06', atto: 'prova', porta: 'sinistro',
    quando: { it: 'I giorni dopo', en: 'The days after' },
    short: { it: 'Segue il sinistro', en: 'Follows the claim' },
    canale: { it: 'Notifiche', en: 'Notifications' },
    elena: { it: 'Sa sempre a che punto è il sinistro, e finché è aperto non riceve offerte', en: 'She always knows where the claim stands, and gets no offers while it is open' },
    axa: { it: 'Un avviso a ogni passaggio, e i messaggi commerciali fermi finché il sinistro è aperto', en: 'A notice at every step, and sales messages on hold while the claim is open' },
    prodotto: 'Adobe Journey Optimizer',
    funzione: { it: 'Avvisi e regole sui messaggi', en: 'Notices and message rules' },
  },
  {
    n: '07', atto: 'mantenuta', porta: 'misura',
    quando: { it: 'Il mese dopo', en: 'A month later' },
    short: { it: 'Aumenta il piano', en: 'Grows the plan' },
    canale: { it: 'Agenzia', en: 'Agency' },
    elena: { it: 'L’agente la chiama a sinistro chiuso. Elena aumenta il piano per Marta', en: 'The agent calls once the claim is closed. Elena grows Marta’s plan' },
    axa: { it: 'AXA vede in una vista sola il percorso dallo spot alla liquidazione, e quanto ha reso la campagna', en: 'AXA sees the path from the ad to settlement in one view, and what the campaign returned' },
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
