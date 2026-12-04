/**
 * Il percorso del deck, in un posto solo.
 *
 * Fino al 9 ott 2026 il percorso stava scritto tre volte — nel rail della nav,
 * nelle card della home e nei `nextHref`/`prevHref` di ogni pagina — e bastava
 * cambiarne uno per avere un deck che diceva due cose diverse su dove si va.
 *
 * Dal 9 ott il percorso è questo elenco. La riunione con il cliente ha ridotto
 * il perimetro della proposta a **trenitalia.com + CRM**: il ramo FS Park, il
 * bivio che lo introduce e il capitolo sulla clean room restano nel repo, ma
 * fuori dal percorso di default — `attiva: false`. Si riaccendono rimettendo il
 * flag a `true`, e nav, home e frecce si riallineano da sole.
 */

export interface Tappa {
  /** Rotta senza base, come la vuole `href()`. */
  slug: string;
  label: string;
  /** Una riga che dice al cliente cosa trova lì. Va nelle card della home. */
  sub: string;
  /** Tronco = contesto comune; Capitolo = la serie numerata; Appendice = per il
   *  team tecnico, in coda e senza numero. */
  kind: 'Tronco' | 'Capitolo' | 'Appendice';
  /** Fuori percorso ma raggiungibile: non appare in nav, home e frecce. */
  attiva: boolean;
  /** Id soluzione per il gating runtime dell'Admin. */
  solution?: string;
}

/*
 * RIORDINATO IL 27 NOV 2026, dopo la critica di design sul deck intero. Il lettore
 * è chi dirige i canali digitali: arrivava alla proposta alla slide 18 e alla
 * richiesta all'ultima. Ora l'ordine è il suo — la sintesi, le tre fasi, i casi, la
 * fase 0 da vicino, i prossimi passi — e quello che serve a FS Technology e al DPO
 * sta in due appendici, in coda. Lo scenario con la persona esce dal percorso: è
 * una storia di fase 2, e in apertura prometteva quello che arriva per ultimo.
 */
/*
 * IL TAGLIO CORTO, 4 DIC 2026. Per l'incontro del 10 dic il deck scende a dieci
 * slide e cambia tesi: dopo la fase 0 non ci sono più una «fase 1» e una «fase 2»
 * in fila, ma due strade (clienti riconosciuti e non riconosciuti) fra cui sceglie
 * chi commissiona. Il meccanismo del collegamento fra i due siti non si mostra: lo
 * si definisce con FS Technology e con chi sviluppa i siti.
 *
 * Con `CORTO` acceso: i casi, le due appendici e le slide di dettaglio escono dal
 * percorso, e le pagine fuori percorso rimandano alla home. ⚠️ Le slide spente
 * portano ancora la copia di prima (tre fasi, Real-Time CDP): prima di rimettere
 * `CORTO` a `false` vanno riscritte sulla tesi delle due strade.
 */
export const CORTO = true;

export const TAPPE: Tappa[] = [
  { slug: 'scenario', kind: 'Tronco', attiva: false, label: 'Scenario',
    sub: 'Il lunedì di Davide, visto dai sistemi' },

  // Il bivio apre il confronto FS Park × Trenitalia: è il racconto di Gruppo,
  // che il cliente ha chiesto di tenere come orizzonte e non come proposta.
  { slug: 'bivio', kind: 'Tronco', attiva: false, label: 'Il bivio',
    sub: 'Due società, due sguardi sullo stesso percorso' },

  { slug: 'trenitalia/partenza', kind: 'Capitolo', attiva: true, label: 'In sintesi',
    sub: 'Dove si perde la vendita, e che cosa proponiamo' },

  // Nasce il 25 nov 2026: la fase 0 porta i due Analytics in CJA senza legare le
  // persone. Dal 4 dic viene subito dopo la sintesi: è la sola cosa che ha una data.
  { slug: 'trenitalia/vista-unica', kind: 'Capitolo', attiva: true, label: 'La fase 0',
    sub: 'I due siti in una lettura sola, in settimane e non in mesi', solution: 'cja' },

  { slug: 'trenitalia/convergenza', kind: 'Capitolo', attiva: true, label: 'Le due strade',
    sub: 'Dopo la fase 0: chi si riconosce, e quali casi si accendono', solution: 'cja' },

  // Chiesto dal Direttore dei canali digitali il 27 ott 2026: «va bene la parte
  // tecnologica, io mi aspetterei dei casi d'uso interessanti».
  { slug: 'trenitalia/casi-duso', kind: 'Capitolo', attiva: !CORTO, label: 'I casi',
    sub: 'Cinque casi su Target, fase per fase', solution: 'cja' },

  // Tutto il capitolo poggia su FS Park e sulla clean room: segue il bivio.
  { slug: 'trenitalia/meta-invisibile', kind: 'Capitolo', attiva: false, label: 'Metà invisibile',
    sub: 'La collaborazione fra società, in una clean room', solution: 'data-collab' },

  { slug: 'trenitalia/percorso', kind: 'Capitolo', attiva: true, label: 'Prossimi passi',
    sub: 'Due decisioni per partire, una scelta per il dopo' },

  { slug: 'trenitalia/appendice', kind: 'Appendice', attiva: !CORTO, label: 'Per il team tecnico',
    sub: 'Dati, ruoli, licenze e sicurezza, fase per fase', solution: 'cja' },
  { slug: 'trenitalia/fondamenta', kind: 'Appendice', attiva: !CORTO, label: 'Lo stack di oggi',
    sub: 'Gli Analytics e il CRM già in casa' },
];

/** Le tappe nel percorso di default, in ordine. */
export const PERCORSO = TAPPE.filter((t) => t.attiva);

/** I capitoli numerati: la serie 01–0N è loro, il tronco non si numera. */
export const CAPITOLI = PERCORSO.filter((t) => t.kind === 'Capitolo');

const indice = (slug: string) => PERCORSO.findIndex((t) => t.slug === slug);

/**
 * La tappa dopo `slug` nel percorso attivo, o `undefined` se è l'ultima.
 * Chiamata da una pagina fuori percorso (il bivio, FS Park) torna `undefined`:
 * quelle pagine tengono le proprie rotte scritte a mano.
 */
export const prossima = (slug: string): Tappa | undefined => {
  const i = indice(slug);
  return i < 0 ? undefined : PERCORSO[i + 1];
};

/** La tappa prima di `slug`. Per la prima tappa torna `undefined`: lì si va alla home. */
export const precedente = (slug: string): Tappa | undefined => {
  const i = indice(slug);
  return i <= 0 ? undefined : PERCORSO[i - 1];
};

/**
 * Le due rotte di una pagina del percorso, da passare a `DeckContainer`.
 * Prima tappa e ultima tornano alla home: il deck si chiude dove è iniziato.
 */
export const rotte = (slug: string) => {
  const n = prossima(slug);
  const p = precedente(slug);
  return { next: n ? '/' + n.slug : '/', prev: p ? '/' + p.slug : '/' };
};
