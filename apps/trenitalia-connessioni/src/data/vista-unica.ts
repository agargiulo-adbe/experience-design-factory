/**
 * La «Vista unica del funnel» — i dati delle figure del capitolo.
 *
 * NASCE IL 25 NOV 2026, dalla call interna sui casi d'uso: prima di ogni legame
 * fra le persone esiste una fase 0 che porta in Customer Journey Analytics, così
 * come sono, gli Analytics di trenitalia.com e quelli di Le Frecce (app compresa)
 * e li legge su una linea del tempo sola. Il nome viene dalle parole usate con il
 * responsabile dei canali digitali a ottobre: «una vista unica sul funnel».
 *
 * TRE REGOLE, decise prima di disegnare:
 *  · nessuna cifra assoluta plausibile. Le curve e le barre sono indici d'ipotesi
 *    senza scala: in sala un numero diventa «il loro», e questo non lo è;
 *  · la fase 0 NON lega le persone. Ogni figura che mette insieme i due siti lo fa
 *    per giorno e per tratta, e lo dice;
 *  · i campi dei due tag sono quelli VISTI nei beacon di produzione il 25 nov 2026
 *    (Chromium, ricerca Roma Termini → Milano Centrale dalla home): su
 *    trenitalia.com il «Cerca» manda partenza, arrivo, data e ora in eVar51/52/53/55;
 *    Le Frecce, all'arrivo, le riscrive in eVar36/37/38/39 e mette la provenienza in
 *    eVar44. Sullo stesso numero i due tag scrivono cose diverse (eVar51 è la
 *    partenza su trenitalia.com, su Le Frecce porta un altro valore): è la ragione
 *    concreta della rimappatura.
 *  · l'app sta nella report suite di Le Frecce: negli estratti d'uso quella report
 *    suite riceve sia chiamate del browser sia dell'SDK mobile (ott-nov 2026). Le
 *    chiamate non sono visite, quindi non se ne ricava una quota.
 */

/* ── Che cosa entra ──────────────────────────────────────────────────── */
export const FONTI = {
  gruppo: {
    nome: 'La report suite di Gruppo',
    sotto: 'trenitalia.com, nella vostra organizzazione',
    fonti: [{ nome: 'trenitalia.com', dettaglio: 'la ricerca, le pagine, le campagne' }],
    freccia: 'connettore Analytics',
  },
  frecce: {
    nome: 'La report suite di Le Frecce',
    sotto: 'nell’organizzazione di Le Frecce',
    fonti: [
      { nome: 'Le Frecce, sul web', dettaglio: 'all’arrivo e alla conferma; i passaggi in mezzo da verificare' },
      { nome: 'L’app', dettaglio: 'nella stessa lettura; come è tracciata si verifica' },
    ],
    freccia: 'connettore Analytics, con la mappatura fra organizzazioni',
  },
  cja: {
    nome: 'Customer Journey Analytics',
    sotto: 'i due siti in un’unica vista',
    funzioni: ['le tratte con lo stesso nome sui due siti', 'quante ricerche diventano acquisti', 'un avviso quando il numero si discosta'],
  },
  resta: 'Non cambia nessun tag e non si collega nessuna persona: si leggono i totali per giorno e per tratta.',
};

/* L'ipotesi sui tempi: è nostra e lo dice. La mappatura fra organizzazioni si
   chiede ad Adobe; il connettore porta indietro fino a 13 mesi (Experience League,
   «Connect Adobe Analytics to Experience Platform»). */
export const TEMPI = [
  { n: '0', nome: 'Il via', durata: '', esito: 'Il contratto e l’accordo sui due Analytics.' },
  { n: '1', nome: 'Le due fonti', durata: '', esito: 'Un connettore porta dentro i due Analytics così come sono, app compresa.' },
  { n: '2', nome: 'Gli stessi nomi', durata: '', esito: 'La tratta diventa un campo solo, con lo stesso nome sui due siti.' },
  { n: '3', nome: 'Le prime letture', durata: '', esito: 'Prima i numeri che devono tornare con Analytics, poi le analisi.' },
];

/* Il perimetro dell'MVP, 9 dic 2026: la fase 0 si presenta per quello che è, il
   pezzo più piccolo che già restituisce una misura su cui decidere. Tre celle:
   che cosa c'è dentro, che cosa resta fuori, che cosa si ha in mano alla fine.
   «Quanto pesa ciascuna strada» è la stessa promessa della figura a cerchi
   («le aree non sono in scala: le misura la fase 0»). */
export const MVP = [
  { id: 'dentro', k: 'Dentro', v: ['I due Analytics di oggi, app compresa.', 'I totali per giorno e per tratta.'] },
  { id: 'fuori', k: 'Fuori', v: ['Nessun tag nuovo, nessun rilascio sui siti o sull’app.', 'Nessun legame fra le visite.'] },
  { id: 'esito', k: 'In mano, alla fine', v: ['Dove la ricerca non arriva all’acquisto, tratta per tratta.', 'Quanto pesa ciascuna strada: il numero con cui si sceglie.', 'La vista resta in produzione: tenerla oltre il periodo iniziale è una scelta di contratto.'] },
];

/* ── Prima di accendere, e prima di proseguire ───────────────────────── */
/* Dal panel del 26 nov 2026. La licenza si dice per quello che è (CJA non è nel
   contratto di oggi, e parte con un periodo iniziale senza costo — «sei mesi» fino al 3 dic 2026, tolto perché manca l’approvazione scritta; la destinazione
   Target chiede Real-Time CDP, e dal 3 dic 2026 serve solo dalla fase 2: nella fase 1 i gruppi restano quelli di Analytics. Decisioni dell'owner del
   27 nov 2026: Journey Optimizer nel Gruppo è di FS News, il pacchetto CJA non è un
   tema del cliente). Il DPO vede già la fase 0, perché il
   connettore porta righe di visita con identificativi pseudonimi. E la fase 1 si
   sviluppa solo dopo le prime letture: è un cancello, non un parallelo. */
export const PRIMA = [
  { k: 'A contratto',
    v: ['Customer Journey Analytics, che oggi non è nel vostro contratto: la licenza parte con un periodo iniziale senza costo.',
        'La fase 1 non chiede licenze nuove: chiede un rilascio sui due siti. Real-Time CDP serve dalla fase 2, per portare i gruppi di clienti a Target.'] },
  { k: 'A FS Technology',
    v: ['I campi che entrano e quelli esclusi, la conservazione, la regione dell’istanza, la finalità di consenso.',
        'La connessione, gli accessi e la sicurezza, che autorizza FS Technology.',
        'Per Target in home: nessuna finalità nuova, da verificare con il gestore del consenso; gli spazi li assegna il marketing.'] },
  { k: 'Per passare alla fase 1',
    v: ['La perdita fra i due siti, tratta per tratta.',
        'La quota di conferme che arrivano da trenitalia.com: è quella che la fase 1 può legare.',
        'La quota di Safari e iOS. Se non si prosegue, connessione, dati, data view e mappatura si cancellano, con una conferma scritta.'] },
];

/* ── La stessa tratta, scritta due volte ─────────────────────────────── */
export const CAMPI = {
  tcom: {
    dove: 'Su trenitalia.com, al «Cerca»',
    righe: [
      { k: 'Partenza', v: 'eVar51', es: 'Roma Termini' },
      { k: 'Arrivo', v: 'eVar52', es: 'Milano Centrale' },
      { k: 'Data', v: 'eVar53', es: 'il giorno scelto' },
      { k: 'Ora', v: 'eVar55', es: 'l’ora scelta' },
    ],
  },
  frecce: {
    dove: 'Su Le Frecce, all’arrivo',
    righe: [
      { k: 'Partenza', v: 'eVar36', es: 'Roma Termini' },
      { k: 'Arrivo', v: 'eVar37', es: 'Milano Centrale' },
      { k: 'Data', v: 'eVar38', es: 'il giorno scelto' },
      { k: 'Ora', v: 'eVar39', es: 'l’ora scelta' },
      { k: 'Da dove arriva', v: 'eVar44', es: 'www.trenitalia.com' },
    ],
  },
  derivato: { nome: 'Tratta', es: 'Roma Termini → Milano Centrale', nota: 'un campo derivato, che vale anche sui mesi passati' },
  attenzione: 'Sullo stesso numero i due tag scrivono cose diverse: eVar51 è la partenza su trenitalia.com, su Le Frecce porta un altro valore. Per questo si rimappa prima di leggere.',
};

/* ── Una linea del tempo sola ────────────────────────────────────────── */
/* Ventotto giorni d'ipotesi, indice senza scala. Il venerdì e la domenica
   salgono, come in un calendario ferroviario; il giorno 19 le conferme cedono
   mentre ricerche e arrivi tengono: è «il giorno che non torna», l'esempio del
   rilevamento delle anomalie. Gli ultimi sette sono la previsione. */
const ritmo = [0.92, 0.88, 0.9, 0.95, 1.18, 0.98, 1.12];
const giorno = (i: number, base: number, ampiezza: number) =>
  +(base * (1 + (ritmo[i % 7] - 1) * ampiezza) * (1 + i * 0.004)).toFixed(2);

export const SERIE = (() => {
  const n = 28;
  const ricerche = Array.from({ length: n }, (_, i) => giorno(i, 100, 1));
  const arrivi = ricerche.map((v, i) => +(v * (0.62 + 0.02 * Math.sin(i / 3))).toFixed(2));
  const conferme = arrivi.map((v, i) => +(v * (i === 18 ? 0.18 : 0.52 + 0.015 * Math.cos(i / 2))).toFixed(2));
  const previsione = Array.from({ length: 7 }, (_, j) => giorno(n + j, 100, 1) * 0.62 * 0.52);
  /* L'app, dal 9 dic 2026: una quarta linea, con un ritmo suo (più piatto nella
     settimana) e SENZA il cedimento del giorno 19. È il punto della figura: se le
     conferme sul web cedono e l'app tiene, il guasto è sul web. Il livello è
     d'ipotesi come gli altri e non dice una quota: le chiamate non sono visite. */
  const app = Array.from({ length: n }, (_, i) => +(giorno(i, 44, 0.55) * (1 + 0.03 * Math.sin(i / 2.2))).toFixed(2));
  return { n, ricerche, arrivi, conferme, app, previsione: previsione.map((v) => +v.toFixed(2)), anomalia: 18 };
})();

export const LINEE = [
  { id: 'ricerche', nome: 'Ricerche su trenitalia.com', p: 'a' },
  { id: 'arrivi', nome: 'Arrivi su Le Frecce da trenitalia.com', p: 'b' },
  { id: 'conferme', nome: 'Conferme su Le Frecce, web', p: 'c' },
  { id: 'app', nome: 'Conferme in app', p: 'd' },
] as const;

/* ── Dove si perde, tratta per tratta ────────────────────────────────── */
/* Indici: le ricerche della tratta valgono 100. Le tratte sono vere, i valori
   no. Tre righe portano la lettura che decide a chi parlarne. */
export const TRATTE = [
  { tratta: 'Roma Termini → Milano Centrale', ricerche: 100, arrivi: 64, conferme: 35 },
  { tratta: 'Napoli Centrale → Roma Termini', ricerche: 100, arrivi: 38, conferme: 21,
    lettura: 'cala nel passaggio fra i due siti', chi: 'chi governa il percorso d’acquisto',
    /* L'esempio di test è nostro, non del cliente: sta dentro ciò che la fase 0
       permette (Target su trenitalia.com) e riprende il caso «la home che riconosce
       chi ha già cercato». */
    azione: 'A chi ha cercato questa tratta e torna in home, la ricerca già pronta: un clic e arriva a Le Frecce.',
    perche: 'Si perde prima dell’arrivo: la leva è su trenitalia.com, dove Target lavora già, non sul prezzo.' },
  { tratta: 'Milano Centrale → Venezia Santa Lucia', ricerche: 100, arrivi: 66, conferme: 17,
    lettura: 'cala dopo l’arrivo: prezzo, disponibilità o percorso?', chi: 'il revenue management' },
  /* La terza lettura è della call del 26 nov: su una tratta le conferme possono
     superare gli arrivi da trenitalia.com, perché lì si entra direttamente da Le
     Frecce. Dice qualcosa sul ruolo del sito, tratta per tratta. */
  { tratta: 'Firenze S.M.N. → Roma Termini', ricerche: 100, arrivi: 41, conferme: 47,
    lettura: 'si compra più di quanto arrivi: si entra da Le Frecce', chi: 'Sales e digitale insieme' },
];

/* ── Le analisi del primo giorno: oggi, e con la vista unica ─────────── */
export const ANALISI = [
  { nome: 'La domanda prima del prezzo', primo: false,
    domanda: 'Quali tratte e quali date si cercano su trenitalia.com, e con quanto anticipo?',
    oggi: 'Si legge nel solo Analytics di Gruppo, senza sapere che cosa succede dopo.',
    con: 'Accanto, quanti arrivano su Le Frecce e confermano, per la stessa tratta e lo stesso giorno.',
    funzione: 'campi derivati' },
  { nome: 'Il giorno che non torna', primo: true,
    domanda: 'Un giorno le conferme calano e le ricerche no: dove è successo?',
    oggi: 'Due report da affiancare a mano, quando qualcuno se ne accorge.',
    con: 'Un numero solo fra i due siti, e un avviso quando si discosta dal solito.',
    funzione: 'anomalie' },
  { nome: 'Il web o l’app, per tratta', primo: true,
    domanda: 'Su quali tratte la conferma passa di più dall’app?',
    oggi: 'Il dato dell’app sta negli Analytics di Le Frecce, separati da quelli di trenitalia.com.',
    con: 'Web e app nella stessa vista, divisi per tratta e per giorno.',
    funzione: 'una connessione' },
  { nome: 'Le settimane che arrivano', primo: false,
    domanda: 'Quali settimane, su quali tratte, porteranno più ricerche?',
    oggi: 'Si ragiona sullo storico, a mano.',
    con: 'La previsione disegnata sulla curva, tratta per tratta.',
    funzione: 'previsione' },
  /* Chiesta dal panel del 26 nov per il revenue management: la curva delle
     prenotazioni ce l'ha già, la domanda respinta no. Vale solo se la ricerca
     senza disponibilità è tracciata: la condizione sta nella card. Prende il
     posto della domanda a parole, perché Coworker ha la sua slide in Convergenza. */
  { nome: 'La domanda respinta', primo: true,
    domanda: 'Quante ricerche trovano treni pieni o senza la classe cercata, per tratta e anticipo?',
    oggi: 'Non si vede accanto alla vendita.',
    con: 'Per tratta, se la ricerca senza posti è già tracciata. Se non lo è, si aggiunge dopo la fase 0.',
    funzione: 'campi derivati' },
];

/* ── A chi serve, oltre al digitale ──────────────────────────────────── */
/* Le direzioni si nominano per la leva che governano, e la leva resta loro: la
   lettura la porta il digitale. Decisione del 25 nov 2026. */
export const DESTINATARI = [
  { chi: 'Marketing e Revenue Management', primo: true, legge: 'la domanda cercata per tratta e anticipo, prima che si veda un prezzo', leva: 'il prezzo e i tempi delle promozioni', p: 'a' },
  { chi: 'Chi governa il percorso d’acquisto', primo: true, legge: 'dove il percorso cala fra il passaggio e la conferma, sul web e sull’app', leva: 'il percorso d’acquisto', p: 'a' },
  { chi: 'Sales', primo: true, legge: 'la domanda dall’estero che arriva su trenitalia.com, per paese e lingua. I canali dei partner esteri restano fuori', leva: 'i mercati e i canali', p: 'a' },
  { chi: 'Chi gestisce l’app', primo: false, legge: 'su quali tratte l’app conta di più', leva: 'i contenuti e le card della home', p: 'b' },
  { chi: 'Chi manda SMS e notifiche', primo: false, legge: 'in che giorni e su quali tratte si cerca di più', leva: 'il momento delle offerte, come l’upgrade', p: 'b' },
  { chi: 'Media e campagne', primo: true, legge: 'quali campagne portano ricerche che arrivano alla conferma', leva: 'il budget, tratta per tratta', p: 'b' },
];

/* ── Dalla lettura al test ───────────────────────────────────────────── */
export const CICLO = [
  { nome: 'Si legge', cosa: 'Napoli–Roma: molte ricerche il venerdì sera, pochi arrivi su Le Frecce.' },
  { nome: 'Si fa un’ipotesi', cosa: 'Chi cerca il venerdì vuole il ritorno della domenica, e non lo trova subito.' },
  { nome: 'Si prova su Target', cosa: 'Un test A/B in home: la variante propone anche il ritorno.' },
  { nome: 'Si misura', cosa: 'Sul «Cerca», variante per variante. L’acquisto si lega dalla fase 1.' },
];
