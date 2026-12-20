# Handover — Parte 29 di 29
> Torna all'indice: [HANDOVER.md](./HANDOVER.md) · [README.md](./README.md)

---

## 11. Change log recente (continua dalla Parte 3, prosegue nella Parte 4)

<!-- sezione spezzata a sotto-livello: creata il 20 dic 2026 perché la Parte 3 era al tetto e la
     Parte 4 non aveva spazio; qui le voci del 9 nov che chiudevano la Parte 3 -->

### 2026-11-09 (sera) · Prospettiva Sales: le due call di revisione, e il deck cambia forma

Dopo la review interna e l'allineamento con il responsabile dei canali digitali il percorso passa **da 38 a 25 slide**. ⚠️ Niente è committato, e il panel non copre questo stato.

- **Struttura:** introduzione a una slide di problemi + domanda + mappa; agenda con le quattro idee in una voce sola; «Chi siamo» dopo la copertina; capitolo 07 «La Roadmap» a cinque fasi con la distinzione fra ciò che si avvia subito e ciò che dipende da altri sistemi.
- **Contenuto:** l'idea 2 diventa «Personalizzazione su larga scala» (intermodale come esempio, si propone solo ciò che si può comprare); agenzie dichiarate ipotesi da approfondire, nessun numero di agenzie, online fuori perimetro; niente traduzione come leva; «Come ottimizzare le vendite?» sostituisce «Dove si perdono le vendite?». Tolti WeChat, Santander, Busitalia (nessun collegamento trovato su Roma-Matera).
- **Disattivate con un flag:** `slide-innesto`, `slide-aritmetica`, `slide-passo`. Fuori percorso: `/appendice/`.
- **Regole di design nuove** (in fondo a `global.css`): il colore dice il tipo di slide, titolo a quota fissa, tre soli contenitori. Componenti nuovi `Fascia` (striscia Adobe), `Tempi`, `ProblemiAncore`. Sei foto Firefly per le copertine in `src/assets/generated/sole/`.
- **Agenzie, verificato su Fluffy:** resta solo CJA (Analytics non serve, Target identifica visitatori e non agenzie); legare online e banco richiede una chiave comune, per esempio un codice offerta.
- **Gancio animato:** la tessera «La concorrenza» si accende con ↓ e con → si allarga fino a diventare la slide della domanda.

### Change log — la Prospettiva Sales cambia registro su tutto il deck, e una slide nuova su quello che il cliente ha già fatto (2026-11-09) → §37 (Parte 16)

⚠️ **Questa giornata non è committata**: 14 file modificati nel working tree, e la stanza è **il 10 novembre**. Quello che oggi è in rete è ancora lo stato del 7 nov. — `apps/trenitalia-prospettiva-sales`, `docs/Claude/posta.py`

- **Un giro di registro su tutto il deck, ~40 stringhe.** Il movimento è uno solo e si riconosce voce per voce: l'affermazione sul cliente diventa domanda o constatazione, e il dito puntato sparisce. L'**ask** è il caso che conta — «Confermate la rotta, e portateci al tavolo.» diventa «Una conferma sulla rotta, e un posto al tavolo.», e la chiusa «Non chiediamo di cambiare chi vi accompagna. Chiediamo di essere nella stanza quando il piano si scrive.» diventa «Chi vi accompagna oggi resta. Ci piacerebbe partecipare quando il piano si scrive.» (`ASK_A_VOCE` in `relatore.ts` allineato, perché l'ask sta in un posto solo). Poi: «la vendita è persa prima che una vostra pagina si apra» → «può sfuggire prima del vostro sito»; «a mano non si tiene il passo» → «a mano è difficile stare al passo»; l'etichetta dei punti da «tavolo condiviso» / «il vostro tavolo» a «decisione condivisa» / «decisione vostra»; «Siete in due» → «Oggi gli operatori sono due»; «Un canale che non vi racconta» (WeChat) → «I dati restano dentro WeChat»; «Quello che avete appena firmato» → «L'accordo con Costa Crociere». Due correzioni non sono di tono ma di **attribuzione**: il 96% passa da «parole sue dell'ottobre 2025» a «parole del Direttore Sales, ottobre 2025» (in un deck che gira, «sue» non ha antecedente), e le due referenze dichiarano «Settore diverso» invece di «Altro perimetro».
- **Slide nuova, `slide-citta`, nel capitolo 04** — «Una proposta legata alla città di chi naviga: l'avete già provata». È la prima slide del deck che parte da **un lavoro loro**: offerta mostrata a chi entra da una città, riconosciuta dall'indirizzo IP, **con Adobe Target**, in homepage su campione limitato; pubblico, proposta e gruppo di controllo già impostati e riusabili su altre città; e il punto vero — **dopo la formazione il team Trenitalia l'ha costruita e pubblicata in autonomia**. In fonte: realizzata da FS Technology con il partner di progetto e il supporto di Adobe Ultimate Success; la schermata è un esempio nostro. ⚠️ **Nessun risultato in slide, per scelta**: restano perimetro e che cosa dimostra, perché in sala c'è chi quel lavoro l'ha seguito e i numeri li racconta lui se vuole — e la nota per chi presenta lo dice (`attenzione`). Nuova variante `citta` in `MockIdea.astro`.
- **`SlideIdea.astro`: la colonna destra si scopre a mano.** I quattro blocchi passano da `data-reveal` automatico a **`data-substep`** — ↓ ne fa entrare uno, ↑ lo ritira, → passa alla slide dopo: chi parla decide quando si legge, invece di avere tutto addosso all'ingresso. Con «Riduci movimento» sono tutti visibili, ed è lo stato che i gate misurano.
- **`docs/Claude/posta.py`: il profilo Outlook non è più scritto a mano.** Era fisso su `Main Profile`; su un'installazione nuova si chiama `Main Identity`, e lo script falliva **senza dire perché** — visto il 9 nov migrando su un altro Mac. Ora il profilo si cerca (`glob("*/HxStore.hxd")`) e fra più candidati vince il più grande, che è quello con dentro la posta; se non trova nulla restituisce il percorso storico, così il messaggio d'errore a valle resta quello di sempre.
- ⚠️ **Gate 3.4**: il panel è del **6 novembre**, due giri, e non copre **né** il registro nuovo **né** la slide nuova. Vedi il P0 in testa alla Parte 2.
