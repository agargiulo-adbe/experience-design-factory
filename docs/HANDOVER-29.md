# Handover — Parte 29 di 29
> Torna all'indice: [HANDOVER.md](./HANDOVER.md) · [README.md](./README.md)

---

## 11. Change log recente (continua dalla Parte 3, prosegue nella Parte 4)

<!-- sezione spezzata a sotto-livello: creata il 20 dic 2026 perché la Parte 3 era al tetto e la
     Parte 4 non aveva spazio; qui le voci del 9 nov che chiudevano la Parte 3; il 21 dic anche quelle del 10 nov, il 23 dic quelle dell'11 nov -->

### 2026-11-11 (tarda mattina) · Storia di Intesa: dopo il panel, copia, agenda e Prossimi passi

Otto commit dopo il secondo giro di panel, tutti **pubblicati**: `f9ff00a`, `ea3c77f`, `1fc829d`, `bc2a978`, `2e3dd73` (più i docs `c483850`). In sintesi: la lettura «prima che lasci l'email» con i sei canali; «Accanto» e «nome» tolti come gergo; Real-Time CDP uniformato; il passaggio Analytics di nuovo fuori percorso (scelta dell'owner del 10, ribaltata per errore dal giro del panel); **Prossimi passi da quattro slide a due**; il feedback del team sull'innesto (sistemi della banca non più nominati) e su m-06; **titolo in due livelli e agenda a sei voci** con gli stessi nomi in barra, copertine e `<title>`; i P1 di fatto rimasti dal panel (dato Nomisma, Projects, 12 ore, consenso via email). Gate su `2e3dd73`: `audit:deck` 177 righe 0 HARD, `copy-audit` 0 HARD, `audit:ink` pulito, `audit:taglio` allineato, `audit:og` PASS, `astro check` 0. Dettaglio in §42.14 (Parte 19). ⚠️ Non coperto dal panel: P0 in testa alla Parte 2.

### 2026-11-11 · Storia di Intesa: due giri di panel, e le correzioni pubblicate

Panel a due giri sullo stato pubblicato (rilevanza 3,5 → 4,0, rischio 3,17 → 3,67); innesto «Accanto» senza sostituzione disegnata, chiusura come proposta, passaggio Web Analytics nel capitolo 04, tre slide nuove, taglio corto con l'innesto e sette misure, momenti leggibili sugli schermi bassi. `8d9b79b`…`6d1c288`, pubblicati. Dettaglio, gate e punti aperti in §42.14 (Parte 19).

### 2026-11-10 (sera) e 11-11 · Storia di Intesa: «Dove ci innestiamo» a sei slide, una scala tipografica sola, la rotta delle campagne

Sei commit dopo `a504124`, tutti **pubblicati** (deploy riuscito): `7a43b22`, `376d7a8`, `ee00a1a`, `fdd61f5`, `ae91ab3`, `685832b`. Dettaglio in §42.13 (Parte 19).

- **«Dove ci innestiamo» a sei slide** (`7a43b22`): tolte «unifica» e «motore», che ripetevano schema, pop-in e capability; tre componenti col «+» per i deep dive (Real-Time CDP a 5 passi); «Decisioning» → «AI Decisioning» ovunque; capability su riconosce/sceglie/agisce/misura; ritorno a mappa. **«Quattro domande a cui CJA risponde»** con un disegno per meccanismo (`376d7a8`).
- **Revisione dell'intero deck**: una sola superficie scura, un solo occhiello verde, corpi leggibili nei capitoli 05-07, Coworker a disegno, demo a griglia, cifre TSB in grande, blu di «Farsi trovare» a `#5b9bff` per il contrasto.
- **Sette misure di titolo diventano una** (`ee00a1a`): a 1920 i titoli andavano da 29 a 58 px; ora titolo ≈ 48 e sottotitolo ≈ 24 in `clamp`. A capo armoniosi (`text-wrap` pretty/balance) su tutte le slide.
- **La proposta esclusa non reggeva** (`fdd61f5`): AI Decisioning escludeva lo sconto under 36, ma **Giulia ha 34 anni e ne ha diritto** — al suo posto la polizza casa, «solo dopo la firma». Scenario con titolo sul dato Nomisma/MutuiSupermarket (mag 2026) e frase chiave evidenziata; momenti con mockup più larghi e copy da annuncio; attribuzione con «Solo canali digitali» / «Con Customer Journey Analytics» e legenda.
- **La rotta delle campagne** (`685832b`): verificato che le *orchestrated campaigns* di Journey Optimizer sono documentate da ago 2025, quindi AJO può prendere anche le campagne pianificate. Tre fasi a `data-substep` sotto lo schema — accanto, una famiglia alla volta, una sola piattaforma — e alla terza il riquadro «Campagne» si spegne. Lo strumento di oggi **non si nomina**; la consegna da strumenti terzi, non nativa, sta nelle note del relatore come domanda.
- **Un difetto che esisteva solo in locale** (`ae91ab3`): URL degli sfondi senza virgolette, dove il percorso della cartella ha spazi.
- **Gate**: `copy-audit` 0 HARD / 0 SOFT · `audit:deck` 0 HARD a 1920, 1440, 1280 e 2560 · `audit:ink` pulito. ⚠️ A 3840 sette slide dei momenti con rilievi preesistenti (`wallScale` spento); non rilanciati `audit:fonti` (timeout) e `audit:og`. ⚠️ **Panel ancora fermo al 30 ott.**

### 2026-11-10 (pomeriggio) · Prospettiva Sales: agenzie, misure, registrati e mappa dopo il dry run

Diciassette commit da `65745cf` a `3942b9a`. Dettaglio in §37.20 (Parte 19). ⚠️ Online indietro alle 14:27.

### 2026-11-10 (mattina) · Prospettiva Sales: pop-in dei prodotti, test sulle schede, versione senza rete

Dodici commit da `b23baee` in avanti. Dettaglio in §37.19 (Parte 19).

- **Pop-in a passi** su ogni prodotto che si aggiunge: dieci scene, prodotto × caso d'uso.
- **Agenzie:** il confronto con e senza scheda diventa un test in due ondate assegnate a sorte. Via il pannello degli esperimenti.
- **Figura a tre finestre** su `slide-momenti`; `slide-collab` spenta e assorbita dalla slide Costa.
- **Rifiniture chiuse:** link Firefly, vetrina con cover, letto sonoro. I lockup mancanti non esistono su Brand Center: restano in testo.
- **Versione senza rete:** `scripts/build-offline.sh`.
- **Perimetro visibile:** pillole per Analytics e Target da una definizione sola; l'app esce dalle fonti future del pop-in CJA.

### 2026-11-10 (notte) · Prospettiva Sales: panel, mockup, Brand Center, contenuto chiaro

Sei commit da `5e98621` a `264b4e0`, tutti su `apps/trenitalia-prospettiva-sales`. Dettaglio e verdetto in §37.18 (Parte 19).

- **Committato e in rete** il deck a 25 slide (`5e98621`), che era solo in locale.
- **Mockup delle quattro idee rifatti:** schermate protagoniste, prima/dopo con ↓ solo su personalizzazione e contenuto. Sulla ricerca nessun «dopo»: sarebbe una risposta inventata. La homepage del «prima» ricalca quella vera; tolte le note che ripetevano la barra.
- **Contenuto da mercato a pubblico,** con tre immagini Firefly diverse: il responsabile dei canali digitali ha detto che tradurre non è una priorità. «Materiale» è sparito: fra ferrovieri è il rotabile.
- **Brand Center letto** (`docs/Adobe Material/Adobe Brand Center/`): i loghi delle applicazioni Experience Cloud sono ritirati, più prodotti = lockup della Cloud + nomi in testo. La striscia ora apre con il lockup CX Enterprise ufficiale e ogni tessera porta un'ancora di massimo sei parole. Memoria `brand-center-loghi-prodotto`.
- **Contenuto chiaro:** copertine, capitoli, domanda e firma restano foto, clip e rosso; la striscia Adobe è l'unico blocco scuro. Blocco in fondo a `global.css`, escluso per id: i token in `:root` non cambiano.
- **Sequenza** dichiara che al punto 2 si aggiunge CJA, e ogni passo entra con ↓. «Già vostro» è diventato «già nel Gruppo» (il contratto è di FS Technology).
- **CI rossa da `5e98621`** per due errori di typecheck: corretta in `98740de`.
- ⚠️ Trappola del giro: `object-view-box` al posto di `transform: scale` sulle foto, perché lo scale è letto come scorrimento nascosto e testo su immagine (check `k` e `d`).

### 2026-11-10 · Intesa «Adobe × Intesa Sanpaolo»: CX Analytics dentro «Dove ci innestiamo»
**Pubblicato** in `cb4bdea` (CI e deploy verdi): chiuso il P0 del commit. Innesto a tre componenti, slide capacità, ritorno a mappa, Scenario sul dato Nomisma, momenti rifatti. Panel no; `audit:taglio`/`og`/`fonti` da rifare. §42.12 (Parte 18).

### 2026-11-09 (notte) · Intesa «Adobe × Intesa Sanpaolo»: revisione del team e agenda a sette voci
`1bfd653`, `0fcb92f`, `5cea9f3`. Capitolo «Come si mette a terra», approfondimenti fuori percorso, barra sull'agenda, CX Analytics dopo lo Scenario, `/relatore/`. Dettaglio in §42.11 (Parte 18). In rete senza panel.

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
