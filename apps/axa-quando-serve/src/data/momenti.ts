/**
 * I sette momenti di Elena — fonte UNICA.
 *
 * Da qui leggono la ruota (persona, momenti, chiusura) e le sette slide dei
 * momenti. Due copie a mano degli stessi momenti divergono, sempre.
 *
 * ── PERCHÉ ELENA È GIÀ CLIENTE (diverso da Intesa) ─────────────────────
 * Su Intesa la persona era una prospect: il caso più difficile per una banca.
 * Qui è il contrario, ed è il punto: AXA ha quattro milioni di clienti e di
 * Elena sa già molto — polizze, agenzia, sinistri, telefonate. La storia mostra
 * che cosa succede quando quei pezzi si parlano.
 *
 * ── PERCHÉ PASSA DA UN SINISTRO ────────────────────────────────────────
 * Lo ha chiesto la responsabile delle Service Operations di AXA, che sarà in
 * sala (allineamento interno del 3 dic 2026): carro attrezzi, contact center,
 * liquidazione. È il momento in cui la promessa della campagna diventa vera.
 *
 * ── TRE COSE CHE LA STORIA NON DICE, e perché ──────────────────────────
 *  · che manca la personalizzazione: sul sito c'è Medallia Experience
 *    Orchestration (letto nel codice di axa.it, 3 dic 2026);
 *  · che l'AI nel contact center è una novità: l'hanno, ed è premiata
 *    (Insurance Connect Awards, nov 2025);
 *  · che Marketing Cloud va sostituito: è una scelta della direzione che
 *    incontriamo, e la storia non la tocca.
 *
 * ── I NOMI DI PRODOTTO ─────────────────────────────────────────────────
 * Verificati su fonti interne e Experience League il 3 dic 2026:
 * Adobe Brand Visibility (ex LLM Optimizer), Marketing Campaign Analytics (ex
 * Mix Modeler), Experience Decisioning come capacità di Journey Optimizer.
 * Il connettore Salesforce Service Cloud verso AEP è documentato; la sua
 * latenza no, quindi il momento 05 non promette il tempo reale.
 */

export type Gruppo = 'trovare' | 'contenuto' | 'percorso' | 'misura';

export interface Momento {
  n: string;
  gruppo: Gruppo;
  /** Il blocco dell'offerta, come lo legge un marketer. */
  blocco: { it: string; en: string };
  /** Quando e dove: è una scena, non una riga di requisiti. */
  quando: { it: string; en: string };
  /** Due parole sulla ruota. */
  short: { it: string; en: string };
  /** Il canale, sulla ruota grande. */
  canale: { it: string; en: string };
  elena: { it: string; en: string };
  axa: { it: string; en: string };
  prodotto: string;
}

export const MOMENTI: Momento[] = [
  {
    n: '01', gruppo: 'trovare',
    blocco: { it: 'Farsi trovare', en: 'Being found' },
    quando: { it: 'Una sera, dopo lo spot', en: 'One evening, after the ad' },
    short: { it: 'Chiede all’AI', en: 'Asks AI' },
    canale: { it: 'Assistente AI', en: 'AI assistant' },
    elena: { it: 'Chiede a un assistente AI come risparmiare per l’università della figlia, e trova AXA', en: 'She asks an AI assistant how to save for her daughter’s university, and finds AXA' },
    axa: { it: 'AXA sa su quali domande è citata, e scrive i contenuti che mancano', en: 'AXA knows which questions cite it, and writes the content that is missing' },
    prodotto: 'Adobe Brand Visibility',
  },
  {
    n: '02', gruppo: 'contenuto',
    blocco: { it: 'Contenuti', en: 'Content' },
    quando: { it: 'Il mattino dopo, sul telefono', en: 'The next morning, on her phone' },
    short: { it: 'Vede l’annuncio', en: 'Sees the ad' },
    canale: { it: 'Social', en: 'Social' },
    elena: { it: 'Vede un annuncio per i genitori di Milano, con la voce della campagna', en: 'She sees an ad for parents in Milan, in the campaign’s voice' },
    axa: { it: 'Dalla creatività della campagna, decine di varianti controllate sul marchio mentre nascono', en: 'From the campaign creative, dozens of variants checked against the brand as they are made' },
    prodotto: 'GenStudio for Performance Marketing',
  },
  {
    n: '03', gruppo: 'percorso',
    blocco: { it: 'Riconoscerla', en: 'Knowing her' },
    quando: { it: 'Sabato, nell’area clienti', en: 'Saturday, in the customer area' },
    short: { it: 'Entra in My AXA', en: 'Opens My AXA' },
    canale: { it: 'App', en: 'App' },
    elena: { it: 'Entra in My AXA e trova la sua polizza, con un’informazione utile sul risparmio', en: 'She opens My AXA and finds her policy, with useful information on saving' },
    axa: { it: 'Un profilo solo, da sito, app, contact center e agenzia: arricchisce gli strumenti già in uso', en: 'One profile, from website, app, contact centre and agency, that feeds the tools AXA already uses' },
    prodotto: 'Real-Time CDP',
  },
  {
    n: '04', gruppo: 'percorso',
    blocco: { it: 'Il sinistro', en: 'The claim' },
    quando: { it: 'Lunedì, 8:10, in tangenziale', en: 'Monday, 8:10, on the ring road' },
    short: { it: 'L’auto si ferma', en: 'The car stops' },
    canale: { it: 'App', en: 'App' },
    elena: { it: 'L’auto si ferma. Comincia la denuncia nell’app, esce per una foto e la perde', en: 'The car breaks down. She starts the claim in the app, leaves to take a photo and loses it' },
    axa: { it: 'La denuncia interrotta è un segnale, e il percorso di assistenza parte da lì', en: 'The abandoned claim is a signal, and the assistance journey starts there' },
    prodotto: 'Adobe Journey Optimizer',
  },
  {
    n: '05', gruppo: 'percorso',
    blocco: { it: 'Il contact center', en: 'The contact centre' },
    quando: { it: 'Alle 8:14, al telefono', en: 'At 8:14, on the phone' },
    short: { it: 'Chiama', en: 'Calls' },
    canale: { it: 'Telefono', en: 'Phone' },
    elena: { it: 'Chiama, e l’operatrice sa già dove si era fermata. Il carro attrezzi parte subito', en: 'She calls, and the agent already knows where she stopped. The tow truck is on its way' },
    axa: { it: 'Il contesto arriva sulla scrivania Salesforce del contact center, senza una schermata in più', en: 'The context reaches the contact centre’s Salesforce desk, with no extra screen' },
    prodotto: 'Adobe Experience Platform',
  },
  {
    n: '06', gruppo: 'percorso',
    blocco: { it: 'Fino alla liquidazione', en: 'Until settlement' },
    quando: { it: 'I giorni dopo', en: 'The days after' },
    short: { it: 'Segue il sinistro', en: 'Follows the claim' },
    canale: { it: 'Notifiche', en: 'Notifications' },
    elena: { it: 'Non deve più chiamare per sapere a che punto è. E nessuna offerta finché il sinistro è aperto', en: 'She always knows where things stand, without calling. And no offers while the claim is open' },
    axa: { it: 'Notifiche a ogni passaggio, e una regola che spegne il commerciale durante il sinistro', en: 'A notification at every step, and a rule that switches off sales messages during the claim' },
    prodotto: 'Adobe Journey Optimizer',
  },
  {
    n: '07', gruppo: 'misura',
    blocco: { it: 'La misura', en: 'Measurement' },
    quando: { it: 'Il mese dopo, in agenzia', en: 'A month later, at the agency' },
    short: { it: 'L’agente la chiama', en: 'The agent calls' },
    canale: { it: 'Agenzia', en: 'Agency' },
    elena: { it: 'L’agente sa che il sinistro è chiuso bene, e la chiama sul risparmio della figlia', en: 'The agent knows the claim closed well, and calls her about saving for her daughter' },
    axa: { it: 'Il percorso intero, dallo spot alla liquidazione, in una vista sola. E quanto ha reso la campagna', en: 'The whole journey, from ad to settlement, in one view. And what the campaign returned' },
    prodotto: 'Customer Journey Analytics',
  },
];

export const GRUPPI: Record<Gruppo, { it: string; en: string }> = {
  trovare: { it: 'Farsi trovare', en: 'Being found' },
  contenuto: { it: 'Contenuti', en: 'Content' },
  percorso: { it: 'Percorso del cliente', en: 'Customer journey' },
  misura: { it: 'Misura', en: 'Measurement' },
};
