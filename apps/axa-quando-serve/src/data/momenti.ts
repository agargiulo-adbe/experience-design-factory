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
 *  · «LA DENUNCIA SI PERDE» è il difetto vero, dalle recensioni negative di My AXA su
 *    App Store (passando a un'altra app per una foto, la denuncia si perde): non si
 *    ammorbidisce. Fonte: docs/AXA/fonti/ricerca-pubblica_20261203.md.
 *  · JOURNEY OPTIMIZER SI VEDE AGIRE: la denuncia persa fa partire «Ti chiamiamo noi?».
 *  · IL 05 È DEL CLIENTE: nessun prodotto Adobe al telefono. CJA legge dopo, e sta al 07.
 *    ↳ 23 dic 2026 (panel): il telefono è il CARING ANGEL di AXA (axa.it/caring-angel), che
 *    col tasto «Ho un'emergenza» manda già soccorso e carro attrezzi, aiuta con la CAI e apre
 *    il sinistro; e il tracking del sinistro c'è già. Il pezzo nuovo è chi lascia la denuncia a
 *    metà SENZA premere il tasto. Al 06 il nuovo è la regola commerciale, non il tracking.
 *  · ATTO III (23 dic 2026, panel + owner): chiude sulla fiducia (si è sentita seguita, il
 *    questionario dopo la liquidazione) e il piano cresce IN AGENZIA, in consulenza; non con una
 *    chiamata commerciale, che faceva del sinistro una leva di vendita.
 *  · L'OFFERTA TRATTENUTA al 06 è l'aumento del piano per Marta (Elena ha già la casa
 *    assicurata): è la stessa che l'agente porta al 07, e il terzo atto nasce dal secondo.
 *  · LA MISURA HA DUE LIVELLI: lo spot e le risposte AI si misurano sulla campagna, in
 *    aggregato (nessuno sa se Elena ha visto lo spot, e l'AI esterna AXA non la vede);
 *    il percorso di Elena parte dal primo clic.
 *
 * AEM (Assets, Sites, Forms) NON compare nelle slide: entra a domanda, e il sito
 * italiano è su Liferay. La riga «Il filo» per ogni momento sta nel dossier.
 * ↳ superato il 23 dic 2026 per AEM Assets (vedi sotto): AEM Sites resta fuori.
 *
 * ── DIETRO LE QUINTE (23 dic 2026, decisione dell'owner) ──────────────
 * La revisione interna (19 e 22 dic) ha chiesto il lavoro che c'è dietro la
 * promessa: audience, contenuti, dati, canali, e la catena del contenuto con
 * AEM, Workfront e Firefly Creative Production. Due forme, e nessuna cambia il
 * percorso da 45 minuti:
 *   · `quinte`: per ogni momento, a richiesta, i fili che lo rendono possibile
 *     (componente Quinte.astro, dietro «Dietro le quinte»);
 *   · una scena, «02 · Dietro le quinte» (promessa.astro, slide-quinte-02), con la
 *     catena che fa nascere l'annuncio: piano → originale → declinazioni →
 *     varianti → pubblico → pubblicazione e risultati.
 * AEM Assets entra come archivio degli originali approvati, Workfront per il
 * piano e la revisione: nessuno dei due tocca il sito. AEM Sites resta fuori.
 * Verificato il 23 dic 2026 su Experience League, helpx e fonti interne (Highspot,
 * catalogo FY27 dell'11 dic; Slack di prodotto). Cose che NON si dicono:
 *  · che GenStudio sceglie il pubblico con le audience di Real-Time CDP: il
 *    pubblico arriva su Meta da RT-CDP (Custom Audiences), GenStudio ne usa solo
 *    la descrizione per scrivere, e pubblica dentro campagne Meta già esistenti;
 *  · «suppression» per il sinistro aperto (in AJO è la lista dei rimbalzi email):
 *    si dice «esce dai percorsi», ed è un criterio d'uscita su audience streaming;
 *  · che Marketing Cloud va sostituito: riceve da RT-CDP i pubblici già calcolati;
 *  · che AEM Assets è incluso in GenStudio: è un prodotto a parte.
 * Il prodotto che il 21 dic un collega non trovava («Firefly Content Production»)
 * si chiama Firefly Creative Production for Enterprise (helpx, 20 nov 2026).
 */

export type Atto = 'promessa' | 'prova' | 'mantenuta';
export type Filo = 'dato' | 'pubblico' | 'contenuto' | 'canale';

/** Le ancore dei quattro fili: sempre le stesse, sempre in quest'ordine. */
export const FILI: Record<Filo, { it: string; en: string }> = {
  dato: { it: 'Il dato', en: 'The data' },
  pubblico: { it: 'Il pubblico', en: 'The audience' },
  contenuto: { it: 'Il contenuto', en: 'The content' },
  canale: { it: 'Il canale', en: 'The channel' },
};

/** Un filo dietro le quinte: una riga (≤20 parole), il prodotto Adobe o il sistema del cliente. */
export interface Quinta {
  filo: Filo;
  riga: { it: string; en: string };
  prodotto?: string;
  /** Dove il filo passa da un sistema del cliente, si dice suo. */
  vostro?: { it: string; en: string };
}

/** Una fonte pubblica con il link: la copertina promette fonti dichiarate, e una fonte senza link chiede di fidarsi. */
export interface Fonte { label: string; url: string }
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
  /** Dietro le quinte, a richiesta. Assente sul 02 (ha una scena sua) e sul 05 (sta nei cinque minuti). */
  quinte?: Quinta[];
  /** Sotto i fili: una cautela (consenso, perimetro), mai un paragrafo. */
  quinteNota?: { it: string; en: string };
  /** Le fonti pubbliche dei fili, con link verificato (23 dic 2026). */
  fonti?: Fonte[];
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
    quinte: [
      { filo: 'dato', riga: { it: 'Le domande sul risparmio per i figli, misurate su un insieme di richieste alle AI, e quali risposte citano AXA', en: 'Questions about saving for children, measured on a set of AI prompts, and which answers cite AXA' }, prodotto: 'Adobe Brand Visibility' },
      { filo: 'pubblico', riga: { it: 'Chi chiede a un’AI non si conosce. Qui si lavora sulla domanda, non sulla persona', en: 'Whoever asks an AI stays unknown. The work is on the question, not the person' } },
      { filo: 'contenuto', riga: { it: 'Le pagine che esistono si migliorano per le AI senza toccare il CMS, se la vostra CDN lo consente', en: 'Existing pages are improved for AI without touching the CMS, if your CDN allows it' }, prodotto: 'Adobe Brand Visibility' },
      { filo: 'canale', riga: { it: 'Si misura il traffico che arriva sul sito da un link citato in una risposta AI', en: 'Traffic reaching the site from a link cited in an AI answer is measured' }, prodotto: 'Adobe Brand Visibility' },
    ],
    fonti: [{ label: 'Brand Visibility', url: 'https://experienceleague.adobe.com/en/docs/brand-visibility/using/essentials/overview' }],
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
    elena: { it: 'In agenzia l’agente sa già che cosa cercava. Insieme valutano un piano per Marta', en: 'At the agency, the agent already knows what she was looking for. Together they assess a plan for Marta' },
    axa: { it: 'Quello che ha guardato da anonima si unisce al suo profilo appena entra nell’area clienti', en: 'What she browsed anonymously joins her profile the moment she logs in' },
    prodotto: 'Real-Time CDP',
    funzione: { it: 'Da anonima a un profilo solo', en: 'From anonymous to one profile' },
    quinte: [
      { filo: 'dato', riga: { it: 'Al login la navigazione anonima si unisce al profilo, con le polizze che arrivano dai vostri sistemi', en: 'At login the anonymous browsing joins the profile, with policies coming from your systems' }, prodotto: 'Real-Time CDP' },
      { filo: 'pubblico', riga: { it: 'Elena entra nel pubblico di chi cerca un risparmio per gli studi, che si aggiorna da solo', en: 'Elena joins the audience of people looking at saving for studies, which updates itself' }, prodotto: 'Real-Time CDP' },
      { filo: 'canale', riga: { it: 'Quando l’agente apre la scheda, vede l’interesse per un risparmio dedicato agli studi', en: 'When the agent opens the record, they see the interest in saving for studies' }, vostro: { it: 'Quale strumento, si decide con voi', en: 'Which tool, we decide with you' } },
    ],
    quinteNota: { it: 'L’unione si configura solo con il consenso raccolto sul sito, e all’agente non arriva la cronologia. Consulenza e adeguatezza restano dell’agente.', en: 'The merge is configured only with the consent collected on the site, and the agent never gets the browsing history. Advice and suitability stay with the agent.' },
    fonti: [{ label: 'Identity Service', url: 'https://experienceleague.adobe.com/en/docs/experience-platform/identity/features/identity-linking-logic' }],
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
    quinte: [
      { filo: 'dato', riga: { it: 'L’app segnala la denuncia ferma oltre una soglia di inattività, da tarare con le Service Operations', en: 'The app reports a claim idle beyond an inactivity threshold, to be tuned with Service Operations' }, prodotto: 'Adobe Experience Platform Mobile SDK' },
      { filo: 'pubblico', riga: { it: 'Il percorso parte solo per chi ha lasciato la denuncia a metà, non per chi l’ha chiusa', en: 'The journey starts only for people who left the claim halfway, not for those who finished it' }, prodotto: 'Adobe Journey Optimizer' },
      { filo: 'contenuto', riga: { it: '«Ti chiamiamo noi?» è scritto e approvato prima. Nel momento si decide soltanto se mandarlo', en: '“Shall we call you?” is written and approved beforehand. In the moment, the only decision is whether to send it' }, prodotto: 'Adobe Journey Optimizer' },
      { filo: 'canale', riga: { it: 'Una notifica nell’app My AXA. Il «sì» e il punto in cui si era fermata arrivano al Caring Angel, con un’integrazione da decidere con voi', en: 'A notification in the My AXA app. The “yes” and the point where she stopped reach the Caring Angel, through an integration to be decided with you' }, vostro: { it: 'Il vostro Caring Angel, con gli strumenti AI che avete già', en: 'Your Caring Angel, with the AI tools you already have' } },
    ],
    quinteNota: { it: 'Il tasto «Ho un’emergenza», il soccorso, la CAI con l’operatore e la chiamata automatica con la Black Box ci sono già. Il pezzo nuovo è chi, senza Black Box, lascia la denuncia a metà.', en: 'The “I have an emergency” button, roadside help, the accident form with an operator and the automatic Black Box call already exist. The new piece is whoever, without a Black Box, leaves the claim halfway.' },
    fonti: [
      { label: 'Caring Angel, axa.it', url: 'https://www.axa.it/caring-angel' },
      { label: 'eventi e azioni', url: 'https://experienceleague.adobe.com/en/docs/journey-optimizer/using/configure-journeys/about-data-sources-events-actions' },
      { label: 'notifiche push', url: 'https://experienceleague.adobe.com/en/docs/journey-optimizer/using/channels/push/push-config/push-configuration' },
    ],
  },
  {
    n: '05', atto: 'prova', porta: 'sinistro',
    quando: { it: 'Alle 9:14, al telefono', en: 'At 9:14, on the phone' },
    short: { it: 'La richiamano', en: 'Gets a call' },
    canale: { it: 'Telefono', en: 'Phone' },
    elena: { it: 'Tocca «sì» e la chiama un Caring Angel. Sa già dove si era fermata, e le manda il carro attrezzi come fa oggi', en: 'She taps “yes” and a Caring Angel calls her. They already know where she stopped, and send the tow truck as they do today' },
    axa: { it: 'La chiamata è del vostro Caring Angel, con la denuncia a metà davanti', en: 'The call comes from your own Caring Angel, with the half-finished claim in front of them' },
  },
  {
    n: '06', atto: 'prova', porta: 'sinistro',
    quando: { it: 'Finché il sinistro è aperto', en: 'While the claim is open' },
    short: { it: 'Segue il sinistro', en: 'Follows the claim' },
    canale: { it: 'Notifiche', en: 'Notifications' },
    elena: { it: 'Segue il sinistro dal tracking che ha già, e finché è aperto nessuno le propone un’offerta', en: 'She follows the claim on the tracking she already has, and nobody offers her anything while it is open' },
    axa: { it: 'Gli avvisi accompagnano il tracking, e i messaggi commerciali restano fermi finché il sinistro è aperto', en: 'Notices go with the tracking, and sales messages stay on hold while the claim is open' },
    prodotto: 'Adobe Journey Optimizer',
    funzione: { it: 'Avvisi e regole sui messaggi', en: 'Notices and message rules' },
    quinte: [
      { filo: 'dato', riga: { it: 'Ogni cambio di stato arriva dal vostro sistema sinistri, con tempi da misurare insieme', en: 'Every status change arrives from your claims system, with timings to be measured together' }, prodotto: 'Adobe Experience Platform' },
      { filo: 'pubblico', riga: { it: 'Chi ha un sinistro aperto esce dai percorsi commerciali, e ci rientra quando si chiude', en: 'Anyone with an open claim leaves the sales journeys, and returns once it is closed' }, prodotto: 'Adobe Journey Optimizer' },
      { filo: 'contenuto', riga: { it: 'Un avviso per ogni stato, scritto una volta sola, accanto al tracking che c’è già', en: 'One notice per stage, written once, next to the existing tracking' }, prodotto: 'Adobe Journey Optimizer' },
      { filo: 'canale', riga: { it: 'Campagne, agenti e telesales ricevono l’elenco di chi ha un sinistro aperto', en: 'Campaigns, agents and telesales receive the list of people with an open claim' }, prodotto: 'Real-Time CDP', vostro: { it: 'Salesforce Marketing Cloud, se è il vostro strumento di campagne', en: 'Salesforce Marketing Cloud, if it is your campaign tool' } },
    ],
    quinteNota: { it: 'Chi decide pressione e priorità fra avvisi, campagne e l’orchestrazione che avete sul sito si fissa con voi.', en: 'Who sets contact pressure and priority across notices, campaigns and the orchestration already on your site is agreed with you.' },
    fonti: [
      { label: 'tracking, axa.it', url: 'https://www.axa.it/caring-angel' },
      { label: 'criteri d’uscita', url: 'https://experienceleague.adobe.com/en/docs/journey-optimizer/using/orchestrate-journeys/create-journey/journey-properties' },
      { label: 'verso Marketing Cloud', url: 'https://experienceleague.adobe.com/en/docs/experience-platform/destinations/catalog/email-marketing/salesforce-marketing-cloud-exact-target' },
    ],
  },
  {
    n: '07', atto: 'mantenuta', porta: 'misura',
    quando: { it: 'Marzo, a sinistro chiuso', en: 'March, with the claim closed' },
    short: { it: 'Il piano cresce', en: 'The plan grows' },
    canale: { it: 'Agenzia', en: 'Agency' },
    elena: { it: 'Dopo la liquidazione dice che si è sentita seguita. In agenzia, con l’agente, fa crescere il piano per Marta', en: 'After the settlement she says she felt looked after. At the agency, with the agent, she grows Marta’s plan' },
    axa: { it: 'Il percorso di Elena in una vista sola, dal primo clic al questionario dopo la liquidazione', en: 'Elena’s journey in one view, from the first click to the survey after settlement' },
    prodotto: 'Customer Journey Analytics',
    funzione: { it: 'Il percorso su tutti i canali', en: 'The journey across every channel' },
    quinte: [
      { filo: 'dato', riga: { it: 'Sito, app, agenzia, contact center e sinistri in un percorso solo, se una chiave cliente comune li lega', en: 'Site, app, agency, contact centre and claims in one journey, if a shared customer key links them' }, prodotto: 'Customer Journey Analytics' },
      { filo: 'pubblico', riga: { it: 'Quanti hanno fatto un percorso come quello di Elena, e dove si sono fermati gli altri', en: 'How many followed a journey like Elena’s, and where the others stopped' }, prodotto: 'Customer Journey Analytics' },
      { filo: 'contenuto', riga: { it: 'Quali caratteristiche dell’annuncio hanno reso di più, variante per variante', en: 'Which features of the ad performed best, variant by variant' }, prodotto: 'GenStudio for Performance Marketing' },
      { filo: 'canale', riga: { it: 'Lo spot si misura in aggregato, accanto agli altri investimenti, e affianca la misura della vostra agenzia media', en: 'The TV spot is measured in aggregate, alongside the other investments, next to your media agency’s measurement' }, prodotto: 'Marketing Campaign Analytics' },
    ],
    quinteNota: { it: 'Dal contact center entrano motivo ed esito del contatto, non le registrazioni. Quali chiavi comuni avete, si vede con voi.', en: 'From the contact centre come the reason and outcome of the contact, not the recordings. Which shared keys you have, we check with you.' },
    fonti: [
      { label: 'CJA e contact center', url: 'https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-usecases/cross-channel/call-center' },
      { label: 'Marketing Campaign Analytics', url: 'https://experienceleague.adobe.com/en/docs/marketing-campaign-analytics/using/overview' },
      { label: 'GenStudio Insights', url: 'https://experienceleague.adobe.com/en/docs/genstudio-for-performance-marketing/user-guide/insights/overview' },
    ],
  },
];

/** Le cinque porte del finale: dove la direzione vuole andare più a fondo. */
export const PORTE: { k: Porta; it: string; en: string; q: { it: string; en: string }; prodotti: string; href: string }[] = [
  { k: 'trovare', it: 'Esserci nelle risposte AI', en: 'Being in AI answers', q: { it: 'Con Marca e digitale', en: 'With Brand and digital' }, prodotti: 'Adobe Brand Visibility', href: 'promessa/#slide-m-01' },
  { k: 'contenuti', it: 'La campagna che rende di più', en: 'The campaign that performs best', q: { it: 'Con Marca e l’agenzia creativa', en: 'With Brand and the creative agency' }, prodotti: 'Workfront · AEM Assets · Firefly · GenStudio', href: 'promessa/#slide-quinte-02' },
  { k: 'conoscere', it: 'Conoscere il cliente ovunque', en: 'Knowing the customer everywhere', q: { it: 'Con la rete e l’IT', en: 'With the network and IT' }, prodotti: 'Real-Time CDP', href: 'promessa/#slide-m-03' },
  { k: 'sinistro', it: 'Il sinistro senza contatti evitabili', en: 'The claim without avoidable contacts', q: { it: 'Con Customer e Service Operations', en: 'With Customer and Service Operations' }, prodotti: 'Experience Platform · Real-Time CDP · Journey Optimizer', href: 'prova/#slide-minuti' },
  { k: 'misura', it: 'Che cosa ha reso, e perché', en: 'What paid off, and why', q: { it: 'Con Customer e analytics', en: 'With Customer and analytics' }, prodotti: 'Customer Journey Analytics · Marketing Campaign Analytics · Coworker', href: 'mantenuta/#slide-m-07' },
];

/**
 * «02 · Dietro le quinte» — come nasce l'annuncio che Elena apre (23 dic 2026).
 * Sei stazioni, in ordine di lavoro. Ogni nome di prodotto e ogni frase sono
 * verificati il 23 dic 2026 (commento di testa, «Dietro le quinte»):
 *  · Workfront Planning ↔ GenStudio for Performance Marketing: piano e brief;
 *    la revisione passa dal proofing di Workfront dentro GenStudio;
 *  · AEM Assets: gli originali approvati arrivano in GenStudio via Content Hub;
 *    l'integrazione nativa Workfront–AEM Assets porta il lavoro finito con i metadati;
 *  · Firefly Creative Production for Enterprise: le declinazioni in volume da
 *    flussi riusabili (Workflow Builder, azioni in blocco, Firefly Services);
 *  · GenStudio: varianti con Firefly e punteggio di marchio (Brand validation);
 *  · Real-Time CDP → Meta (destinazione Facebook Custom Audiences): il pubblico
 *    NON lo sceglie GenStudio;
 *  · GenStudio «Activate» pubblica dentro una campagna Meta già esistente, e
 *    «Insights» riporta che cosa ha reso.
 * ⚠️ Le regole pubblicitarie di Meta sui prodotti assicurativi possono limitare
 * il targeting: si verifica con AXA prima di dire «genitori di Milano» come regola.
 */
export const CATENA_02: { ancora: { it: string; en: string }; riga: { it: string; en: string }; prodotto: string }[] = [
  { ancora: { it: 'Il piano della campagna', en: 'The campaign plan' }, riga: { it: 'Obiettivo, pubblici e date stanno in un piano solo, che vedono tutti', en: 'Goal, audiences and dates sit in one plan that everyone sees' }, prodotto: 'Workfront Planning' },
  { ancora: { it: 'L’originale dell’agenzia creativa', en: 'The creative agency’s original' }, riga: { it: 'Creatività e regole del marchio arrivano in un archivio, già approvate', en: 'Creative and brand rules land in one library, already approved' }, prodotto: 'AEM Assets' },
  { ancora: { it: 'Le declinazioni in volume', en: 'Versions at volume' }, riga: { it: 'Formati e misure per ogni canale escono da flussi che il team creativo costruisce una volta', en: 'Formats and sizes for every channel come out of flows the creative team builds once' }, prodotto: 'Firefly Creative Production for Enterprise' },
  { ancora: { it: 'Una variante per pubblico', en: 'One variant per audience' }, riga: { it: 'Ogni variante nasce con un punteggio di marchio e passa dalla vostra revisione', en: 'Each variant comes with a brand score and goes through your review' }, prodotto: 'GenStudio for Performance Marketing' },
  { ancora: { it: 'Il pubblico, dai vostri dati', en: 'The audience, from your data' }, riga: { it: 'I clienti che hanno guardato le pagine del risparmio, con il consenso al marketing, arrivano su Meta già calcolati', en: 'Customers who viewed the savings pages, with marketing consent, reach Meta as a ready-made audience' }, prodotto: 'Real-Time CDP' },
  { ancora: { it: 'Pubblicazione e risultati', en: 'Publishing and results' }, riga: { it: 'L’annuncio esce su Meta in una campagna già aperta, e ogni variante torna con i suoi risultati', en: 'The ad goes out on Meta in a campaign already running, and each variant comes back with its results' }, prodotto: 'GenStudio for Performance Marketing' },
];

/** Le fonti della scena «02 · Dietro le quinte», verificate il 23 dic 2026 (helpx risponde 403 ai client automatici: si apre a mano). */
export const FONTI_02: Fonte[] = [
  { label: 'AXA · comunicati stampa sulla campagna', url: 'https://corporate.axa.it/comunicati-stampa' },
  { label: 'Workfront Planning e GenStudio', url: 'https://experienceleague.adobe.com/en/docs/workfront/using/adobe-workfront-planning/planning-and-genstudio-integration/get-started-with-workfront-planning-and-genstudio-integration' },
  { label: 'AEM Assets in GenStudio', url: 'https://experienceleague.adobe.com/en/docs/genstudio-for-performance-marketing/user-guide/content/connect-aem-repo' },
  { label: 'Firefly Creative Production for Enterprise', url: 'https://helpx.adobe.com/firefly/web/work-with-enterprise-features/creative-production/creative-production-overview.html' },
  { label: 'Controllo del marchio in GenStudio', url: 'https://experienceleague.adobe.com/en/docs/genstudio-for-performance-marketing/user-guide/guidelines/brand-validation' },
  { label: 'Real-Time CDP verso Meta', url: 'https://experienceleague.adobe.com/en/docs/experience-platform/destinations/catalog/social/facebook' },
  { label: 'Pubblicazione da GenStudio', url: 'https://experienceleague.adobe.com/en/docs/genstudio-for-performance-marketing/user-guide/activation/create-activation' },
];
