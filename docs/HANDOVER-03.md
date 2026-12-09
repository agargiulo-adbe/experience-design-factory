# Handover — Parte 3 di 27
> Torna all'indice: [HANDOVER.md](./HANDOVER.md) · [README.md](./README.md)

---

## 11. Change log recente

### 2026-12-04 / 2026-12-09 · «Connessioni Intelligenti» si accorcia: fase 0 come MVP e due strade al posto delle fasi 1 e 2 (`7211f8b3`, `2bf6dc75`, `75c76c19`, `20d63e2b`, `71fb0bb1`, `c28aff70`, `6e4ce1fa`, `40215bf0`, `2f2e8155`, `cc1532d6`, `d804214f`, `e4a77ca7`, `a43ca619`)
<!-- scritta da /handover il 2026-12-09 dai messaggi di commit: chi possiede l'experience la completi in §36 (Parte 8) -->
- **4 dic sera, taglio corto:** dopo la fase 0 non ci sono più fase 1 e fase 2 in fila ma **due strade** (clienti riconosciuti e non riconosciuti), con l'ordine scelto da chi commissiona; deck a dieci slide in quattro capitoli (`CORTO` in `data/percorso.ts`, casi e appendici fuori percorso). Figura nuova `DiagCerchi`: una base e due insiemi che si sovrappongono, aree dichiarate non in scala. Esce il meccanismo di collegamento fra i due siti, resta «una chiave condivisa» da definire con FS Technology. «Real-Time Activation» al posto di Real-Time CDP è **scelta dell'owner, non nome ufficiale di prodotto**. Nessuna promessa di durata: «settimane, non mesi». Meno testo su cinque slide, nuova slide «Ogni strada accende casi diversi». audit:deck 0 HARD sulle rotte attive.
- **9 dic:** la tratta in due stati (oggi / con la fase 0) con un test nominato; le tre funzioni della vista unica dette in chiaro; l'app letta accanto alla misura; la fase 0 presentata come **MVP minimo e in produzione**, con l'accordo sui due Analytics al posto del via libera; le strade cambiano nome e i **sette casi** tornano con sette pagine di dettaglio sullo stesso telaio; la linea del tempo torna nella fase 0 con l'app come quarta linea; «che cosa occorre» in tre voci (già in uso, si aggiunge, da fare). ⚠️ Nessun panel sullo stato nuovo (P0 in Parte 2).

### 2026-12-03 · AXA «Quando serve» nasce in una giornata, «Connessioni Intelligenti» riscrive la fase 1, `compose.py` innesta slide ufficiali (`1cae1206`, `8abf17e2`, `3a68ada1`, `8b7bde2f`, `3fb71138`, `0fae6363`, `c3a36298`)

Sette commit di tre sessioni, tutti pubblicati (`main` = `origin/main`).
- **AXA Italia, `apps/axa-quando-serve`** (Storia, §45 · Parte 27): bozza per l'incontro del 20 gen 2027. Prima stesura a sette momenti uguali su una ruota (`3a68ada1`), riscritta la sera come **storia in tre atti** sulla campagna TV del cliente, citata e mai proiettata, con un finale a **cinque porte** (`c3a36298`). Dossier gated; il motore `DossierPage` riceve tre token facoltativi (`--dw-em`, `--dw-em-style`, `--dw-stat-min`) con default invariato. `deck-audit`: `.ex-frase` è testo in linea, non un blocco (falso positivo dei check `a` e `g`). Seed `0047` (draft, fuori showcase) **da applicare a mano**. ⚠️ Panel mai lanciato: P0.
- **«Connessioni Intelligenti»** (§36, Parte 8): prima dell'incontro sui casi d'uso con chi dirige i canali digitali la **fase 1 non dice più il meccanismo** (una chiave comune fra i due siti, punto aperto con FS Technology) e non chiede **licenze nuove**; Real-Time CDP entra dalla fase 2; il caso «la home riconosce chi ha già cercato» parte dalla fase 0; tempi relativi al via; licenza con «un periodo iniziale senza costo» senza durata finché non c'è l'approvazione scritta (`8abf17e2`, `8b7bde2f`). Poi un **giro di qualità con i cancelli di Hallmark** letti a mano: 20 occhielli tolti, note da 13,5 a 17-19 px (`3fb71138`), e l'audit vero di Hallmark che riduce 396 FAIL a **quattro difetti reali** di contrasto e a capo (`0fae6363`). ⚠️ Contenuto cambiato dopo il panel del 27 nov: P0.
- **`scripts/pptx/compose.py`** (`1cae1206`): `innesta()` copia una slide da un altro deck Adobe con immagini, link e note (con `con_layout` anche sfondo e forme del layout); `trova()`/`riscrivi()` riscrivono il testo di una forma ereditata conservandone carattere e corpo run per run; `ordina()`; il controllo della fascia del piè di pagina esclude le slide ereditate e non riscritte. Provato su un deck di primo incontro: 17 slide ufficiali innestate, 7 rifatte sulla loro grafica.

Restano nel working tree, non di `/handover`: altre modifiche a `compose.py` e `package.json`, `scripts/documents/`, `.vscode/mcp.json`, `.gitignore` (P1 in Parte 2).

### 2026-11-28 → 12-02 · nessun commit nuovo; la Factory consegnata a un collega come zip
Dopo `36507a50` (28 nov, già registrato qui sotto) nessun commit. Il 28 nov un collega Adobe ha chiesto «il repo della webapp per Intesa» per clonarla e adattarla a un altro cliente: consegnato **`git archive --format=zip --prefix=experience-design-factory/ HEAD`** (130 MB, 2.152 file, a `36507a50`), che prende solo i file tracciati — controllato: nessuna cartella cliente sotto `docs/`, nessun `.env` né chiave, niente `node_modules`/`dist`. Il consiglio dato insieme: l'app da sola non compila (dipende da `packages/core`), e per un cliente nuovo non si sbianca una copia di Intesa ma si parte da `experience-brief` → `brand:tokens` → `new:experience`, prendendo poi da Intesa solo i componenti (è la strada di InSalute, §44). Nel working tree resta lavoro non committato di tre workstream: P1 in Parte 2.

### 2026-11-27/28 · `centralino-adobe` diventa un server condiviso: nessun login a mano, nessun «profilo occupato»
Lavoro nel repo **`~/dev/centralino`** (ramo `adobe-m365`, `9875e59`). Un solo processo, il LaunchAgent `com.centralino.adobe` (`centralino-adobe installa`), possiede il profilo Chrome di Outlook web; il server MCP di ogni sessione Claude è un cliente sottile su un socket Unix (`~/Library/Application Support/Centralino-Adobe/demone.sock`, 0600), e se il server è spento lo riaccende. Ricarica Outlook web ogni due ore se nessuno lo usa (i cookie si rinnovano), e quando la sessione scade il rinnovo parte da solo in una finestra visibile (single sign-on, al più un'approvazione Okta Verify; se nessuno approva, pausa di 30 minuti). La fonte la sceglie il router (`instradamento.py`): Outlook web → attesa del rinnovo → **cache locale `HxStore.hxd`** (blocchi LZ4, letti con `pread`, mai `mmap`: SIGBUS sul file vivo; ~13 s per una scansione intera, **senza date**). La risposta dalla cache lo dichiara in prima riga e porta la domanda per l'utente «scavo in profondità o mi baso su quello che c'è?», che si risponde col parametro `profondita`. Teams non ha riserva locale. Dal telefono si lavora via Remote Control in una sessione del MacBook, non dalla chat di claude.ai. In questo repo: `/account-open` non chiede più login né comandi, `scripts/dottore.sh` controlla plist e socket. 31 test del modulo verdi; sei test di altri moduli del Centralino falliscono anche senza queste modifiche. Il 28, uscito il vecchio server del 25 nov che teneva il profilo, verificato dal vivo: ricerca su Outlook web in 0,6 s e due ricerche concorrenti. Resta da vedere il primo rinnovo automatico vero (P1 in Parte 2).

### 2026-11-27 · «Connessioni Intelligenti» riordinato per chi decide, e il secondo giro di panel (`d2156d77`, `b7cf148f`)
La proposta arrivava alla slide 18 e la richiesta all'ultima: ora sintesi in una pagina → tre fasi → casi → fase 0 da vicino → prossimi passi, e quello che serve a FS Technology e al DPO in due appendici (una nuova, solo fatti dalle pagine pubbliche Adobe con il link). Il binario (`FiguraBinario`) sostituisce i tre cerchi. Prima, le decisioni dell'owner (`a46eadec`): Journey Optimizer esce (licenza di un'altra società del Gruppo), i pubblici CJA → Target passano da Real-Time CDP, sei mesi di licenza senza costo al posto del pacchetto CJA. Il secondo giro ha trovato una frase smentita dalla pagina linkata (il connettore copia tredici mesi, i tre mesi sono la finestra di lettura). Dettaglio §36.12 (Parte 8); punti aperti nel P1 in Parte 2.

### 2026-11-25/26 · «Connessioni Intelligenti»: i casi nel tempo, la Vista unica, tre fasi e il panel (`4d94e054`, `b310afb6`, `664ec2d1`, `3f060b62`)
Dopo le call del 24-26 nov il piano passa da tre passi a **tre fasi**: 0 Vista unica (i due Analytics in CJA, senza legare persone né toccare i tag), 1 la conferma d'acquisto su Le Frecce (dove gira già un tag che scrive nella report suite di trenitalia.com), 2 il login, unico identificativo persistente, da cui entra il CRM. Nuovo capitolo «Vista unica del funnel» a nove slide, con le eVar dei due siti lette sui beacon di produzione. Panel a due giri con cinque lettori, azionabilità +0,8. Dettaglio §36.12 (Parte 8).

### 2026-11-26 · Labrador nei comandi d'account (`08069cd5`, `cc689be1`)
Labrador (MCP interno Adobe) risponde un account alla volta per Sub ID: non dà il book, quindi **non sostituisce PanoAI**. `/account-open` fa una chiamata (renewal brief entro 180 giorni, altrimenti la chat) o usa la cache se ha ≤7 giorni; `/account-close` non chiama, ma prima di proporre una riga al Registro guarda se il CRM ha già la trattativa; `/accounts rinfresca` (+ `pnpm accounts --labrador`) sceglie a zero token fino a sei account con rinnovo entro 120 giorni. Limiti misurati: niente sforamenti né concorrenti, team spesso sbagliato, una riga annuale di un pluriennale sembra «in scadenza», ARR per famiglia di prodotto e non per contratto. Memoria `labrador-mcp`.

### 2026-11-25 · Storia di Intesa: una copia per Awesome, fuori da github.io (`58da03b4`, `3b4e3fb9`, `4a0f61a5`, `08ffe9f9`)
La rete del partner (e AdobeCorp) risponde NXDOMAIN su `*.github.io`: `scripts/awesome-pack.sh` costruisce la versione A alla radice del dominio e la impacchetta per Awesome (`EDF_SITE`/`EDF_BASE`/`EDF_OUT` spostano la build senza toccare le tre di sempre). Senza chiavi Supabase spariscono contatore e frase che lo annuncia (`conContatore` nel motore). Awesome inietta i suoi analytics accesi: `adtechAnalyticsConfig` con `autoPageviews:false` in testa a ogni pagina, verificato sul sito. Su decisione dell'owner `--insieme` porta anche «Fateci una domanda», che scrive su Supabase come la versione B. La console di Intesa ora rimanda alle domande del modulo (`?p=intesa-storia-insieme`). Memoria `github-io-bloccato-dns-aziendale`.

### 2026-11-23 · `account-tidy` non sposta un file che un generatore dell'account scrive per nome (`d336ee49`), e Outlook passa da `centralino-adobe` (`487b570a`)
Chiudendo Ferrovie lo script aveva spostato in `03-analisi` il seed `0037` che `strato-deck/genera.py` scrive in radice: alla generazione dopo si sarebbe sdoppiato. Ora un file in radice citato nei sorgenti dell'account resta dov'è, e `.bak.` nel nome va in `_superato/`. Lo stesso giorno il connettore Microsoft 365 di claude.ai smette di collegarsi al tenant Adobe: `/account-open` e la guida operativa puntano a `centralino-adobe` (Outlook web, casella intera e archivio; date solo via `since`/`until`).

### 2026-11-23 · «Connessioni Intelligenti»: casi su Target in tre passi in fila, il CRM con l'acquisto
Tre configurazioni e panel a due giri, rischio da 2,0 a 3,4 (`e4513ce4`…`29fb2a3c`); casi e slide-muro in figure (`09e0f764`, `622d0000`); passi in fila dopo la call col partner (`b79aa76d`); la sera lo status del CRM scende al secondo passo, perché sul sito non si fa login (`41433c59`). Dettaglio §36.10-11 (Parte 8).

### 2026-11-22 · Console: Contributi leggibile e barra su telefono (`0b719399`, `3199c77d`)
Pagina Contributi rifatta (riepilogo, aperture, domande filtrate, curatela) e nav mobile su due righe senza scorrimento orizzontale. Dettaglio in §42.38, Parte 25.

### 2026-11-22 notte · Un cookie di un altro dominio non si legge da `document.cookie`
Data per assente `s_vi` leggendo i cookie della pagina: un cookie del dominio di raccolta non è mai visibile lì. Si legge dal contesto del browser (`page.context().cookies(url)` in Playwright). Dettaglio in §43 (Parte 23).

### 2026-11-22 sera · Panel a due giri su un documento d'account, e una premessa smentita alla fonte
Il workflow `panel-review` gira con `scriptPath` solo dentro la directory di lavoro: copiato lo script nella cartella del verdetto. Il fact-checker ha letto le librerie Tags pubbliche e smentito un fatto del 12 nov (niente ECID Service sul sito d'acquisto del cliente): una premessa d'architettura si riverifica sulla libreria in produzione, non sugli appunti. Dettaglio in §43 (Parte 23).

### 2026-11-22 · `.pptx` composti: dove si rende il PDF su questa macchina
Per un documento tecnico d'account (git-ignorato) sul template Adobe: `python-pptx` non c'è nel Python di sistema, si lancia con `uv run --with python-pptx --with pillow --with lxml`. Installati via Homebrew **poppler** e **LibreOffice** (servono a `audit:pptx`). ⚠️ LibreOffice **non vede Adobe Clean** (font di Creative Cloud): rende in Helvetica/Libertine e il check `U` dà HARD **falsi**. Il PDF da consegnare si esporta da **PowerPoint** via AppleScript, aprendo il file da `~/Library/Containers/com.microsoft.Powerpoint/Data/Documents/`: da `docs/` PowerPoint chiede un permesso (errore −9074) e resta bloccato su un dialogo modale. Verifica: `pdffonts` deve elencare solo AdobeClean (+ Wingdings dei punti elenco).

### 2026-11-19 · «Ciascuno conta» in tredici slide, quattro salette (`1147bce`, strato v8)
Dopo la sessione col leadership team del 17: `slide-cerchi` (il cuore sui dati del cliente, il resto in demo) e `slide-marzo` (la giornata in una pagina) nel percorso principale; quarta saletta «Contenuti su scala»; pianta con plenaria in fascia e salette 2×2. Strato riservato v8 su Supabase. Dettaglio in §43 (Parte 23).

### 2026-11-18 sera e 11-19 · Storia di Intesa: la slide Forrester, la copia offline del 19, il video di Coworker, il momento 04
`8196055` poi `1f3f16b`: «Servizi finanziari, la prima industry di Adobe» da occhiello a titolo, poi il 19 «FSI, la prima industry di Adobe» e lead senza punto (scelta dell'owner, senza fonte pubblica: ripiego nella nota). `b64f677` le dieci maggiori banche USA sotto il titolo. `dd39f08` `email.py`: la prima riga di tabella è intestazione solo se seguita da `|---|`. `10997d4` titolo «FSI». Zip offline rifatto su quel commit nella cartella OneDrive del meeting; script ora in `docs/Factory/pacchetto-offline/`. Il video di Coworker che «non parte» in Chrome: pausa dall'esterno con l'audio (cuffie Bluetooth), non il deck. `c97cd99` momento 04: le tre banche dell'assistente al posto di «altre due banche», tre buste paga e 30 giorni come nella guida di Intesa. `f2f38c9` testata dei momenti non più sotto la barra a 1512×982 (soglia 940 → 1040, `safe center`). §42.26 (Parte 25).

### 2026-11-18 pomeriggio · Storia di Intesa: CJA ovunque, il «Come funziona» allineato ai sette momenti, la scaletta dei relatori nel presentatore
`7cfa6b7` nota della copertina 02 che dice quale dato. `3686325` «CX Analytics» → Customer Journey Analytics in tutto il deck. `8bfd7f5` la fine del «Come funziona» porta sempre alle «Quattro domande» (`goTo` + `replaceState`). `7fb9fad` note del presentatore = script (`data/script.ts`, generato dal sorgente del PDF) anche nel «Come funziona». `6e13042` scaletta di tutti i relatori con conto alla rovescia (`data/scaletta.ts`). `0911ce3` via le date di verifica dalle fonti. `c998fd1` Crédit Agricole senza «soprattutto». `ab68627` app dopo la firma, banner al 04, email al 05, «Digitali / Con gestore», 07 «Il giorno della firma», TSB ridetto. §42.25 (Parte 24).

### 2026-11-18 mattina · Storia di Intesa: il piede al passo 10 e la finestra presentatore
`25f66f7` il piede del «Come funziona» accende i capitoli per lista di passi (`anche`/`salta`): al 10 Riconosce e Sceglie e orchestra. `d2e2a3e` + `459728c` `/presentatore/` (tasto P) con `PresenterBridge` sul modello di mim-alfabeti, e `e0b7b8f` il suo pulsante nella bottoniera: corrente e successiva, note, passo del pop-in, cronometro, comandi a tasti sintetici, 51 miniature cliccabili da `scripts/miniature.ts`; registro della copertina 02 corretto. Script PDF riallineato al testo reso (§42.24, Parte 24).

### 2026-11-18 · Storia di Intesa: script che si ricollegano a ogni pagina, CRM «via API o connettori nativi», la firma dal core
`759e2f4` `suOgniPagina()` in `src/scripts/avvio.ts` (col ClientRouter gli script restavano legati alla prima visita: attribuzione, flusso dei dati, temi e modi morti al rientro); CJA «legge i dati che già raccogliete con Adobe Analytics» (niente Web SDK sul sito); CRM «via API o connettori nativi» ovunque. `0fa99fa` Executive workshop «Ambizione e priorità». `ae59189` passo 10: «richiesta firmata» dall'NDG alla riga EVENTO di JO, le due proposte del mutuo chiuse, freccia «audience da CJA». §42.23 (Parte 24). Da altre sessioni: `ad16c78` tredici regole di wording nel Giro 0 di `/umanizza`; `9ff5dfb` `unicredit-coworker-pod` riordinato (quadro, Analytics, Analytics + Target, video su Dynamic Media).

### 2026-11-22 · InSalute «Dalla parte dell'assicurato» committata e online
`4c1c4403`: app, `scripts/deck-replica.ts`, `scripts/pptx/replica.py`, migrazione `0039`, registrazioni in deploy, hub, showcase (spenta), root scripts e `deck-routes`. Stage per percorso; ripristinata la voce TIM dello showcase sovrascritta il 17; commento sul tema escluso neutralizzato. `audit:docs` pulito, build verde. Panel ancora da lanciare (P0). Dettaglio in §44 (Parte 24).

### 2026-11-17 sera · InSalute «Dalla parte dell'assicurato»: experience e prima versione PowerPoint, con un motore di replica nuovo
`apps/insalute-assicurato` (Prospettiva, 4 capitoli, 17 slide) sulla pelle della Storia di Intesa, ricolorata sul marchio InSalute; referenze Inail e CSS (2020, dichiarato); tre idee con una domanda ciascuna; sei domande di discovery. Nuovi `pnpm deck:replica` + `deck:replica:pptx`: il deck HTML diventa un `.pptx` modificabile (210 caselle di testo, animazioni, note). Gate verdi, **non committato**, panel non lanciato. Dettaglio in §44 (Parte 24).

### 2026-11-17 sera · Storia di Intesa: il video nuovo di Coworker con i segnalibri rifatti, i temi in due gruppi, «come si legge» e la logica del «Come funziona»
`0726a52` clip nuova su un altro ambiente AEM (player ricavato dall'indirizzo del video), sette segnalibri rifatti sui fotogrammi; Prossimi passi con «Solo accennati» e «Visti in dettaglio» come gruppi e modalità a un tocco; guida in quattro zone prima del passo 1; iniziative commerciali solo sui clienti e su «programmate»; look-alike nato in Real-Time Activation; «fase 0» tolta dal flusso. §42.22 (Parte 24).

### 2026-11-17 pomeriggio · Storia di Intesa: Sankey trascinabile, attribuzione 20% → 66%, Prossimi passi dai temi di oggi, loghi sulle Referenze
`18d401e` il Sankey si ridisegna trascinando «Prodotto» sulla colonna di mezzo; `e742782` ridisegno in tre battute leggibili; `9e3ee51` la fascia sotto il grafico non sovrappone più due testi; `4cbfa73` didascalia più grande e gradino sotto i 780 px; `121f986` Prossimi passi con i cinque temi colorati e i loghi ufficiali delle referenze; `833247a` l'attribuzione chiude sul 20% → 66% per il Controllo di Gestione; `c8c886e` merge del branch del Sankey; `3fea4ff` titolo «Da dove vi piacerebbe ripartire?» e tema «Customer Journey Analytics». §42.21 (Parte 24). Da un'altra sessione: `942e337` nasce `apps/unicredit-coworker-pod` («Da dove partiamo», per il 23 nov), senza sezione qui.

### 2026-11-17 · «Ciascuno conta»: l'iniziativa in undici slide, e la riconciliazione come condizione per partire
`8f80b58` le frecce si fermano ai due capi del deck; `4aaa054` tre verbi (misurare, conoscere, personalizzare), flusso a 11 slide senza divisori, `r-mvp` con i servizi professionali Adobe e il partner, lab di marzo a tre salette; `59ba33c` la riconciliazione fra i due siti diventa la condizione per partire (verdetto a inizio dicembre), non un cancello a fine gennaio. Strato v7 caricato, deploy verificato online. §43 (Parte 23).

### 2026-11-17 · Storia di Intesa: fili di Journey Optimizer, bottoni sempre cliccabili, «In breve» spento · `HowItWorks` nel motore · regole dei deck fuori da CLAUDE.md
`7440366` fili da bordo a bordo e ramificazione simmetrica nei flussi di JO; `3a1d494` i bottoni del bordo della mappa si accorciano invece di sparire (`bordo()`); `d90a27b` in `HowItWorks` la freccia segue l'ultima parola (delta su 81 bottoni di otto experience: un solo cambiamento); `6020d8c` «In breve» spento. §42.20 (Parte 24). Da altre sessioni, committati qui: `f09a2fe` le regole delle experience passano da `CLAUDE.md` a `.claude/rules/experience-decks.md` (si caricano sui file di `apps/`, `packages/`…); `8f80b58` «Ciascuno conta», le frecce si fermano ai capi del deck e il secondo tasto chiude l'apertura.

### 2026-11-16 sera · Storia di Intesa: le due call interne
`236ec7e`, `0ef369b`, `d3fa399`: codice pratica e NDG come ipotesi dichiarata; look-alike via RTA; Sankey; «Come funziona» unico in overlay dal bottone sulla mappa; modalità presentatore (G); «In breve»; marchio Adobe nei mockup; pillole in volo leggibili; margini. §42.19 (Parte 24).

### 2026-11-16 · Storia di Intesa: i «Come funziona» animati, in 3D e poi in 2D, dietro `?pop3d=1`
`b9b2d29`…`288bfa4`: `pnpm render:3d` e la skill `factory-3d` (scene Blender nei colori dell'app); le clip dei tre pop-in su `?pop3d=video`; poi i meccanismi in 2D con i componenti del deck su `?pop3d=1`, due giri di panel (credibilità 2,7 → 3,8) e le correzioni nella sola variante (`v2d` in `pop.ts`). Deck principale invariato. Dettaglio in §42.18 (Parte 24).

### 2026-11-15 · Storia di Intesa: rifinitura per la sala ibrida · e un dossier su InSalute Servizi
`497bdc2`, `6a2fab0`, `a5676b1`: i sette cerchi del giro di Giulia crescono con lo schermo; «Giulia *Stitching*» al posto di «ricucita all'indietro»; la nota del PC condiviso in riquadro; «quanto pesa il canale fisico»; etichette e pillole dell'innesto più grandi solo sopra i 940 px d'altezza; la nota della filiale sotto la sua riga. Dettaglio in §42.17 (Parte 24). `74fe5b5`, da un'altra sessione: guscio `dossier-insalute.astro` in `intesa-dopo-la-firma` per l'incontro del 24 nov, contenuto in `restricted_docs` (slug `intesa-insalute`, migrazione `0037`, seed git-ignorato).

### 2026-11-14 (mattina) · Storia di Intesa: l'attribuzione come pannello di CJA, e le cifre Unipol verificate
`8221d4d`: pannello di Customer Journey Analytics con il selettore Ultimo clic | Algoritmico (digitale 20% → 66%, cifre di esempio), quote in `data/attribuzione.ts` condivise col mock del momento 07. Le cifre Unipol del Summit restano fuori: non dette in sessione, solo nella bozza del deck. Dettaglio in §42.17 (Parte 24).

### 2026-11-14 · Storia di Intesa: l'innesto a carte, la mappa delle capacità, il grafo delle identità
`29c0407` (**pubblicato** su `main`): schema dell'innesto a carte che si girano, pillole chi/come, ciclo delle due Next Best Experience, legenda delle frecce, «Come entrano i dati». Poi: «Real-Time CDP» → «Real-Time Activation» (scelta dell'owner, nome non ufficiale), sottotitolo «Quello che avete resta», mappa Riconosce·Sceglie·Invia·Misura sulle slide di approfondimento, `slide-chiave` come grafo delle identità con lo stitching (verificato su Fluffy), ritorno riscritto, Unipol rifatta dal deck del Summit senza le cifre, referenze senza il nome in alto, team a colonne uguali. Committati e pubblicati in `36e2755`, con un errore di tipo corretto (`CAPACITA` `as const`) che avrebbe reso rossa la CI. Poi `28034fb`: la CI era **rossa dal merge del 13** per `content-audit` (la frase sulla precedenza ripetuta due volte negli approfondimenti); ora resta in `slide-serve` e la carta dell'arbitro rimanda. CI e deploy verdi. Gate verdi. Dettaglio in §42.17 (Parte 24).

### 2026-11-13 (pomeriggio) · «Ciascuno conta»: il deck presenta il programma, MVP, il cancello che si gira
Tutto pubblicato, con lo strato v6. `14a3658` (motore): un'ancora non lascia più vuota la slide (`azzeraScorrimento` in `deck.ts`). `b47b6f0`: nessuna frase di richiesta, nessun nome di persona (solo ruoli), date in verticale, leva su CJA a tappe. `376250d`: POC → MVP, quattro atti con «Portare a contratto», cancello a tessera girevole, rischi a semaforo, valore e giornate ricalcolati. `fcd1294`: lo strato in sessione si riverifica col server. `a1ab0bf`: nell'apertura la maiuscola cambia in dissolvenza. Dettaglio in §43 (Parte 23).

### 2026-11-13 · «Ciascuno conta»: un documento per il leadership team, e l'apertura

`0051c96` ricostruzione (tesi, direttrici, prova con cancello, GNARR, matrice, annex), pubblicata con lo strato v3. `0131149` (pubblicato): lo script dei due livelli si riesegue a ogni pagina (`data-astro-rerun`), così una pagina in cache non lascia l'Annex nella nav pubblica; il prossimo passo diventa una linea. `4a3502b` **presentazione + annex** in un documento solo, tutto dietro il token, con «Il dettaglio →» e il ritorno. `4796ea3` **l'apertura** a tutta pagina. Pubblicati la sera con lo strato v4. Dettaglio in §43.

### 2026-11-13 · Storia di Intesa: un giorno di revisione con l'owner, ultrawide, verifiche su Fluffy
Branch `feat/intesa-check-referente`, da `06782cb` a `c7f12c4`, in `main` dal merge del 13 nov. Dettaglio in §42.16 (Parte 19).
- **Schermo intero sul 21:9:** l'unità del deck passa da `vw` a `--vu` (16:9 inscritto); slide in un 16:9 al centro e radice del tipo che cresce oltre 1920. `audit:deck --ultrawide` nuovo; tolleranza di `e` proporzionale alla radice.
- **Copia e struttura:** capitoli coi nomi di prima, copertina «dal primo segnale alla firma», Financial Services ricca, slide-chi senza prodotti, «Orchestrare» che si apre da sola, schema d'integrazione con frecce verso Canali e strumento di campagna, colonna del momento di Giulia, legenda «Prodotto Adobe», «non‑cliente», «Next Best Experience».
- **Gate:** a capo puliti, taglio allineato, `audit:deck` senza HARD nuovi (soft `a`/`i` e `e` d'artefatto sui 21:9); zip offline rigenerato a ogni commit.

### 2026-11-12 (sera) · «Ciascuno conta»: il deck interno riscritto, copertine da Adobe Stock, e una ricostruzione in corso

`b125ac3` (pubblicato): deck interno riscritto per il leadership team, da 37 a 35 slide, testo circa dimezzato, chiaro e scuro alternati, corpi più grandi, figure nuove; `audit:deck` 0 HARD su entrambi i livelli, `audit:ink` pulito, `copy-audit` 0/0. `230e18f` (pubblicato): otto copertine di capitolo da Adobe Stock. Poi, nella stessa sera, l'owner ha cambiato il disegno della prova (sequenziale con un cancello, vedi §43) e chiesto la tesi in apertura, le tre direttrici, la matrice dell'effort e un annex: **ricostruzione iniziata e non committata**. Decisioni archiviate nella cartella d'account git-ignorata. Dettaglio in §43 (Parte 23).

### 2026-11-12 (sera) · Storia di Intesa: il check col referente, il capitolo 03 rivisto, due giri di panel

Branch `feat/intesa-check-referente` (`7eb8b71` → `5d6980a`), in `main` dal merge del 13 nov. Vocabolario della banca su tutto il deck, capitolo 03 «Integrazione» con le cornici e la slide `slide-chiave`, una riga per momento su prodotto/API/front-end, Coworker senza Chat/Projects e con un video segnaposto, team a sei. Panel a due giri: sei condizionati, medie scese rispetto all'11 (chiarezza 3, rischio 3); applicati «Tre banche» → «Tre banche e Unipol», Unipol senza le cifre del Summit, gli score sui non clienti come domanda, il trimestre dal primo invio. Gate a 0 HARD. Dossier `0031` riscritto per il 19 e applicato in produzione; titolo della pagina corretto (`800a6ee`); branch rinominato senza il nome del referente. Dettaglio in **§42.15 (Parte 19)**; escono dal backlog il P0 «panel mancante» e il P1 «decisioni dopo il 9 nov».

### 2026-11-12 · Trenitalia: nasce «Ciascuno conta», la versione interna del percorso dopo la Direzione Sales

Commit `68b6867`, **pubblicato** (`/trenitalia-ciascuno-conta/`). App nuova generata con `pnpm new:experience` e portata sulla **pelle della Prospettiva** (global.css copiato, non importato), tipo `interno`, spenta sullo showcase. Sei capitoli e 21 slide: il numero di ogni giorno, la prova sui dati, il percorso, la giornata, chi c'è, che cosa resta. Copertina con il chiasmo «Ciascuno conta / Conta ciascuno» sulla folla di punti (`Folla.astro`), la linea del venduto (`Venduto.astro`), la scaletta per colonne. Gate: `audit:deck` 0 HARD su 7 rotte, `audit:ink` pulito, `copy-audit` 0, `audit:og` PASS, `audit:wrap` pulito a 1920/1440 (circa 28 code corte solo a 1280). Strato interno in `/dossier/`, gated, seed `0037` git-ignorato in `docs/Ferrovie/`, `audit:dossier` PASS in produzione. Due trappole: l'id `#slide-domanda` ereditava dalla pelle copiata un fondo rosso pieno (rinominato `slide-nove`), e il tono `onDark` di `HowItWorks` su una dominante scura dava 1,05:1. ⚠️ La sera l'owner boccia il racconto: va riprogettato per la leadership → P0 in Parte 2.

- **2026-11-11** · backlog: esce il P0 «la stanza Intesa del 5 novembre non è registrata» — il 5 è stato annullato dal cliente e l'incontro fissato al 19 (registro d'account, 3 nov); i P0 su «Dove ci innestiamo» e sull'invito prendono la data del 19.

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

### Change log — il motore .pptx prende i trattamenti, i comandi d'account diventano espliciti (2026-11-07) → §39 (Parte 21)

- `5b19769` **`scripts/pptx/compose.py` cresce di 104 righe: trattamenti e geometria.** È il motore
  dei deck consegnati come **file**, ed è di tutti i clienti — i builder lo importano e restano
  contenuto puro, quindi un miglioramento qui vale per ogni deck futuro (regola «un artefatto, un
  design system» in `CLAUDE.md`). Insieme: rifiniture di `scripts/account-tidy.py` e di
  `docs/Claude/email.py` (il generatore delle bozze Outlook, corpo 11pt e interlinea 1,15), e
  **`/account-open` e `/account-close` più espliciti** (+88 righe fra i due comandi).
  ⚠️ **Nessuna experience toccata**: nessun gate di deck si apre, e il gate panel 3.4 non lo guarda.
- `3bc2104` **`account-tidy.py`: un accordo quadro è un contratto, non un'analisi.** Due regole di
  smistamento sbagliavano su file veri. «framework agreement», «accordo quadro», «amendment»,
  «addendum» e «annex» non portano `signed` nel nome e finivano in `03-analisi`: una fonte di
  primo livello classificata come materiale di lavoro. E `data.xlsx` — il nome che i gestionali
  danno agli export scaricati a mano — non veniva agganciato da `_data`, che cerca il suffisso:
  serve il nome per intero. Entrambe trovate smistando materiale d'account, non leggendo il codice.
- ✅ **Il working tree è pulito, e due voci di backlog si chiudono con lui.** Il `[P1]` «sedici file
  modificati e non committati» (agg. 5 nov) e il `[P2]` «working tree non pulito» (agg. 19 ott)
  descrivevano lo stesso lavoro in sospeso di più workstream: le nove modifiche su
  `intesa-esperienza-cliente` sono entrate la notte fra il 6 e il 7, il resto con `5b19769`.
  Verificato file per file con `git diff --quiet HEAD`. Erano il rischio da cui sono nati i 18
  file di TIM finiti su `main` per un `git add -A` (§38): chiuso finché resta pulito.


### Change log — Intesa, la Storia: i quattro giri di `/umanizza`, e un occhiello mai tradotto (2026-11-06/07) → §42 (Parte 18)

**Quattro commit** (`7ea2762` `a144a21` `1eca541` `e15d136`) su `apps/intesa-esperienza-cliente`,
da un'altra sessione. Il giro completo su **53 slide**, lette a stato pienamente rivelato — nel
deck i substep si aprono con ↓ e non con →, e la prima cattura le mostrava a metà.

**Prima dei giri, la base.** Il lavoro di copertina del 5 novembre era nel working tree e mai
committato: committato da solo, perché la base di un giro va committata prima dei giri. Nello
stesso tree c'erano otto file di un **Giro 1 interrotto** che portava `copy-audit` da 4 SOFT a 0
**imbottendo le frasi**, e faceva scendere il Gulpease su cinque pagine su cinque toccate.
Riportati a HEAD su decisione dell'autore: è il caso da manuale di un contatore che scende
mentre il testo peggiora.

**Giro 0 — il messaggio.** Tre titoli che funzionavano per qualunque cliente, riscritti: «Dalla
prima scintilla creativa alla distribuzione su ogni canale» → «Adobe ha due metà. Oggi parliamo
di quella che arriva al cliente»; e il titolo che *contava* i riquadri invece di dire che cosa
dicono → «Leader nei quattro Forrester Wave del 2026 che riguardano questo tavolo». Una
**ricostruzione che sembrava un dato vero**: i quattro numeri grandi dell'imbuto, in un deck per
una banca, si leggono come i suoi — «ordini di grandezza illustrativi» stava solo nella riga di
fonte a 12px, e ora le didascalie dicono «· illustrativo». E **la domanda più dura della stanza**
(«perché non costruirlo in casa?») era in fondo a una riga di fonte: adesso è una chiusa che si
legge. ⚠️ Affiancata e non impilata — in colonna il titolo finiva sopra la safe-area a 1440 e
1280 (check `c`, HARD).

**Giri 1-3.** `copy-audit` 4 → **0 SOFT** su 1.178 stringhe; il trattino-perno chiuso con la
**virgola** e non con i due punti, perché il deck ha già sedici perni e la cadenza è quella —
misurati prima di toccare, riverificati dopo: **16 → 16, telai 42 → 42, tolti e non spostati**.
Gli a capo: 18 rilievi e 8 parole appese → **zero in tre passate** (18 → 13 → 11), perché legare
sposta il punto di rottura. La misura ha trovato una pagina fuori scala — `analytics`, Gulpease
67,7 IT / 66,4 EN — e l'ha **lasciata stare**: è la slide tecnica di migrazione, la densità è
appropriata. Lì però lo sguardo ha preso quello che nessun gate vede: fra `</span>` e `<a>` c'era
un a capo, e in resa usciva «Workspace ( quick start)». E su `circolo/slide-due-ritorni` una
**banda vuota di 549px** misurata e non stimata, riequilibrata per id a 171px.

**L'orecchio, ed è dove il giro si è ripagato.** I fatti di terzi non sono stati pingati: aperti
e cercati. Tutti confermati alla fonte — i quattro Forrester Wave col trimestre esatto, e le due
referenze bancarie con i loro numeri. Otto interventi sull'inglese invisibili a ogni conteggio.
E **un occhiello che non era mai stato tradotto**: `risultati/slide-italia` lo teneva in un `<p>`
invece che in un `<T>`, e in inglese la pagina usciva con una riga in italiano in mezzo a tutto
il resto. **Unico caso in tutto il deck, e non lo vedeva nessun gate** — né `copy-audit`, né
`audit:deck`, né le lenti: per loro è testo in pagina e basta. Si vede guardando la slide
nell'altra lingua, che è il mestiere del Giro 3.

⚠️ **Il panel è del 30 ottobre e non copre niente di tutto questo**: è il P0 in testa alla
Parte 2, con l'incontro il 19 novembre e il check col referente l'11.
