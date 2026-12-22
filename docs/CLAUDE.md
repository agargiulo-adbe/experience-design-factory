# docs/ — guida per una sessione di lavoro operativo d'account

Questo file si carica da sé in ogni sessione aperta su `docs/` o su una qualunque
cartella al suo interno, perché Claude Code risale le cartelle padre. Se stai
leggendo qui, stai lavorando **su un account**, non sulla Factory.

> **Questo file è TRACCIATO e il repo è PUBBLICO.** Dentro ci vanno ruoli, non
> nomi di persone; nessun dato di cliente, nessun numero di contratto, nessun
> identificativo. Quelle cose stanno nei `ACCOUNT.md`, che sono ignorati da git.

## Le regole dei deck qui non valgono

Il `CLAUDE.md` di root è il regolamento delle **experience**: 725 righe su slide,
audit, co-brand, tipografia, contratto di leggibilità. Si carica anche qui, perché
è un file padre, ed è quasi tutto fuori tema: **in questo sottoalbero non si
applica**, salvo quando stai effettivamente producendo un artefatto della Factory
(una experience, un dossier gated, un `.pptx` sul template Adobe).

Quello che **resta valido sempre**, perché non riguarda i deck ma il mestiere, è
qui sotto in «Le regole che valgono». Il resto, ignoralo.

## Che cos'è un account, e quali cartelle lo sono

Un **account** è una cartella sotto `docs/` con un `ACCOUNT.md` dentro. Due tipi:

- **un cliente** — `docs/Banca Generali/`, `docs/Unipol/`, `docs/Enel/`…
- **`docs/Adobe/`** — il lavoro che **non è legato a un singolo cliente**: richieste
  di colleghi, materiale trasversale, analisi su più account, processi interni.

**La regola di smistamento:** se la cosa riguarda **un** cliente, va nella cartella di
quel cliente anche se è arrivata da un collega. In `docs/Adobe/` ci sta solo quello che
non ha un cliente, o che ne ha molti insieme.

**Non sono account** e non hanno registro: `docs/Adobe Material/` (deposito di deck e
materiale Adobe — attenzione a non confonderla con `docs/Adobe/`), `docs/Factory/`,
`docs/Claude/`, `docs/superpowers/`. `/account-open` non le apre e `/accounts` non le
elenca.

## I comandi

Dentro una sessione, i tre `/acc…` si trovano con `/acc` + TAB; `/quadro` è il quarto:

| | Che cosa fa |
| --- | --- |
| `/account-open [<Account>]` | legge il Radar, poi il registro, poi le cinque fonti; **riferisce senza scrivere** |
| `/account-close [<Account>]` | deposita lo stato, diff prima di salvare |
| `/accounts [fermi\|rinfresca]` | la vista d'insieme su tutti gli account; `rinfresca` chiede a Labrador i renewal brief dei rinnovi vicini |
| `/quadro [focus]` | **le attività in ordine di quando vanno fatte**: l'inventario chiuso di `pnpm quadro` (ogni voce ha un ID e una classe, o un motivo d'esclusione; una voce sparita dal giro precedente si dichiara) più calendario, posta, Teams, WhatsApp e trascrizioni dall'ultimo giro. `focus` dà la vista per il checkpoint con la manager. I valori delle regole stanno in `Adobe/Radar/quadri/regole.md` |

Più due modi che non sono comandi di sessione ma si usano ogni giorno:
`accounts --apertura` (a chi scrivere oggi) e `accounts --decidi <id> si|no|dopo` (la risposta).

Fuori da una sessione c'è la **stessa parola**, come funzione di shell — nessun nome in più
da ricordare, e costa zero token:

```zsh
# in ~/.zshrc
accounts() {
  ( cd "$HOME/Documents/progetti/Experience Design Factory" && pnpm --silent accounts "$@" )
}
```

Funziona da qualunque cartella, anche fuori dal repo (`pnpm accounts` da solo no: vuole
essere dentro). Due modi in più:
- **`accounts --fermi`** — solo ciò che chiede attenzione;
- **`accounts --cross`** — la **mappa del cross-sell**: per ogni account del book, quali
  prodotti **eleggibili per il piano** ha e quali no. ⚠️ È una **mappa, non un elenco di
  cose da fare**, e per questo non entra nella notifica: una casella vuota diventa
  un'opportunità **solo incrociata con un segnale** del cliente. Le fonti interne del
  ruolo sono esplicite — si parte dal segnale, non dallo SKU che manca, e proporre un
  upgrade senza un caso d'uso è un approccio debole.

**E l'apertura: a chi scrivere oggi.** Lo strato gratuito non si limita a dire che cosa sta
succedendo: incrocia i segnali del Radar col **grafo dei contatti** e propone **una**
conversazione da avviare, con quattro campi obbligatori — se ne manca uno l'apertura **non
esce**, perché una riga senza destinatario fa perdere tempo invece di farne risparmiare.

| Campo | Che cos'è |
| --- | --- |
| **A CHI** | nome, funzione, e «scrivi tu» o «passa dall'AE» **col motivo** |
| **PROPONI** | di che cosa si parla. Uno, non tre |
| **PERCHÉ ORA** | il segnale che la giustifica, con la fonte |
| **MUOVE** | M1, M2 o «relazione» — così si vede se tocca il piano · più `Q4?` |

- **`accounts --apertura`** la mostra · **`--apertura --deposita`** la deposita come riga nel
  file del mese, `Registro_aperture_AAAA-MM.md`, con la decisione vuota, ed è ciò che fa il giro
  della mattina (fino al 20 dic 2026 le aperture stavano in `Registro_opportunita.md`).
- **Una al giorno per davvero**: se oggi una è già stata proposta e non ha risposta, il
  comando rimostra quella invece di aggiungerne un'altra. Tre al giorno fanno sessanta al
  mese, che è la quantità che non si lavora.
- ⚠️ **PROPONI dice di che cosa si parla, non «vendi questo».** La prima versione stampava
  «PROPONI AAM» su un account che da AAM sta **migrando**: il segnale era il rischio sul
  rinnovo, e letto come proposta commerciale diventava falso.
- **Salute rossa e rinnovo sullo stesso prodotto sono una notizia sola**: si fondono, ed è la
  fusione che dà al rischio la data e l'eleggibilità del rinnovo (senza, un rischio su un
  rinnovo eleggibile veniva marcato «relazione»).
- **Niente contatto, niente apertura.** Gli account esclusi si elencano come **buco da
  colmare** — «chiedi all'AE chi conosciamo», o rifai il grafo con `/account-open` — mai come
  assenza di opportunità.

**Il giro di ritorno, che è il pezzo che vale più di tutti**, perché è l'unico che migliora da
sé: ogni apertura porta un id `A-AAAAMMGG-N`, e la risposta si dà in un modo o nell'altro —
a mano nella colonna «Decisione Antonio», o con **`accounts --decidi <id> si|no|dopo`**.

- **NO** → quella combinazione (account + contatto + cosa) **non si ripropone più**;
- **DOPO** → torna fra **21 giorni**;
- **SÌ** → resta aperta, e l'esito lo chiede **`/account-close`**;
- **nessuna risposta** → non si ripropone domani, ma **torna dopo una settimana** con lo
  stesso id: una proposta non risposta è più spesso persa che rifiutata.

⚠️ **La colonna non si riscrive mai**, nemmeno per «aggiornarla»: `--decidi` su una riga già
decisa **rifiuta** e dice cosa c'è scritto. Dopo un mese quella colonna dice quali *tipi* di
segnale diventano conversazioni e quali no — ed è il dato che deciderà se accendere le fonti
esterne, e quali.

**E poi parla il consulente.** Se ci sono rilievi, il giro passa la propria uscita — già
ridotta a una decina di righe — a `claude -p`, che ne ricava **cinque righe**: `OGGI` (su
cosa lavorare e perché), `NON` (cosa sembra urgente e non lo è), `CLIENTE` (un'occasione,
**solo** dove il radar porta un segnale), `DENTRO` (uno spunto da portare all'AE, a un
collega, al manager), `DOMANDA`. Finisce in `giri/AAAAMMGG-HHMM-consulenza.md`, e **la
notifica porta il giudizio invece dei conteggi**.

Tre cose che rendono sostenibile la parte che costa:
- **si gira fuori dal repo**, perché lì il contesto di progetto non serve. Misurato il 13
  ott 2026: dentro 100.821 token di contesto e **$0,36**, fuori 18.538 e **$0,14** — con un
  giudizio migliore. Circa **$3 al mese**;
- **niente nei giorni quieti**: senza rilievi il consulente non viene nemmeno chiamato;
- **non legge posta né Teams.** Giudica su dati già selezionati; leggere le fonti è il
  mestiere di `/account-open`, a richiesta. Il radar del 2 ott non è morto perché Claude
  costa: è morto per 300-500 **chiamate** a settimana su 25 account. Questo ne fa **una**.

⚠️ **Se il consulente non risponde, il radar non tace**: torna la notifica dei conteggi. Un
giudizio mancato non deve spegnere il segnale (provato con `claude` irraggiungibile).

**Che cosa guarda il giro di ogni mattina**, in scala di urgenza: un passo scaduto del
registro · un evento o un'iscrizione che chiude · una **trattativa aperta** che chiude
entro 21 giorni · una **salute in rosso** con la ragione dichiarata · un **rinnovo** entro
30 giorni (eleggibile, o su un account senza registro) · una **trattativa ferma** (data
passata) · un account fermo da oltre 21 giorni. Tutto raggruppato **per account**: tre
righe rosse dello stesso cliente sono una notizia sola.

E ogni mattina alle 07:30, lun-ven, lo stesso giro parte da sé via **launchd**, a costo
zero di token: scrive in `Radar/giri/` e **notifica solo se c'è qualcosa**. Si installa o
si riallinea con **`pnpm radar:install`**; si lancia a mano con `launchctl start
com.gargiulo.radar`. Tre cose da sapere, tutte verificate sul campo il 13 ott 2026:
- la copia che gira sta in **`~/.local/bin/radar-giro`**, non nel repo: da `~/Documents`
  launchd non riesce a **eseguire** uno script (pur riuscendo a leggerne i file);
- launchd parte con un `PATH` minimo dove non c'è **né `pnpm` né `node`**: lo script se lo
  mette da sé, perché un job che funziona a mano e muore sotto launchd è il peggiore dei
  due modi di rompersi;
- essendo due file, possono divergere: `pnpm accounts` lo rileva e lo dice.

## WhatsApp è sempre una fonte — per `/accounts` e per tutto ciò che ne deriva

Vale per l'intera famiglia: `/accounts`, `/account-open`, `/account-close`, il grafo dei
contatti, l'apertura del giro e il Radar. **WhatsApp non è una fonte di scorta da guardare
se avanza tempo**: su quel numero — che è il numero di lavoro, quello della firma delle mail
— arrivano le cose dette in fretta, e sono spesso le più recenti che hai su un referente. Un
giro che salta WhatsApp dà per fermo un account che si è mosso ieri.

Due conseguenze operative:

- **Non si dichiara mai un giro completo con WhatsApp non letto.** Se Centralino non
  risponde — gira via SSH su un'altra macchina, e capita che sia spenta o irraggiungibile —
  la fonte si dichiara **cieca**, in chiaro, accanto all'esito: «WhatsApp non verificato,
  Centralino irraggiungibile». Non è un dettaglio tecnico da tenere per sé: è l'unica cosa
  che distingue «non si è mosso niente» da «non lo so».
- **Un silenzio non verificato non è un silenzio.** Prima di scrivere che un contatto non ha
  risposto, o di proporre un sollecito, WhatsApp va guardato: la risposta che manca nella
  casella molto spesso è arrivata lì.

E vale il contrario di sempre: quell'account **mescola lavoro e vita privata**, quindi nel
registro entra solo ciò che riguarda l'account, e il resto non si cita né si riassume.

## Il Radar e i registri: chi possiede che cosa

Sotto `docs/Adobe/Radar/` vive il **Radar Opportunità**, alimentato a mano da PanoAI
(mensile e trimestrale). Si sovrappone ai registri su una materia sola, e la divisione va
rispettata, se no nascono due copie degli stessi numeri — che divergono **sempre**.

| | Possiede | Esempi |
| --- | --- | --- |
| **Radar** | i **numeri** e la **struttura** | il book (dal FY27 la **patch**, in `Patch_FY27.md`), ARR, ECC ID e IMS Org, team Adobe, prodotti con date di contratto, rinnovi, opportunità aperte, salute, e i **prodotti eleggibili** per il piano (Goal Sheet) |
| **`ACCOUNT.md`** | la **storia** | dove siamo, chi ha la palla, i blocchi, i fatti detti in riunione, i vincoli e il vocabolario del cliente |

Quindi: **il registro non ricopia** ARR, date di rinnovo, identificativi e nomi del team.
Li citerebbe vecchi. Se un numero del Radar è sbagliato si corregge **nel Radar**.

I file del Radar:
- `Mappa_Account/Anagrafica_account.md` — il book, trimestrale
- `Mappa_Account/Panorama_AAAAMMGG.md` — rinnovi, opportunità, rischi; mensile
- `Mappa_Account/Goal_Sheet_FY*.md` — il piano: quali prodotti **contano** per M1/M2, e i
  **tetti** (dal FY27 un prodotto conta solo fino a una quota massima). Il radar usa sempre il più
  recente; uno marcato PROVVISORIO porta le regole comunicate dalla manager prima che esca il
  Goal Sheet, e si riscrive quando arriva
- `Mappa_Account/Patch_FY27.md` — **chi copre che cosa nel FY27**: i gruppi di ogni patch del
  team (AE, segmento, ARR, pipe e base di rinnovo dal foglio della manager) e l'abbinamento fra
  il book FY26 e i gruppi nuovi. `pnpm accounts` lo legge: un account passato a un'altra patch
  non conta più per il piano, e i suoi casi aperti diventano passaggi di consegne
- `Mappa_Account/_PROMPT_PanoAI.md` — i prompt per rinfrescarlo (~10 minuti)
- `Registro_opportunita.md` — backlog trasversale dei **segnali**, celle corte; il seguito delle
  celle in `Registro_opportunita_storia.md`, le righe chiuse in `Registro_opportunita_archivio.md`;
  le **aperture** in `Registro_aperture_AAAA-MM.md` (dal 20 dic 2026). **La colonna «Decisione
  Antonio» non si tocca mai**, in nessuno di questi file: è dove una persona scrive SÌ / NO / DOPO
- `alias_cartelle.md` — con che nome un account sta nel book (`Telecom Italia` è `TIM`)
- `giri/AAAAMMGG-HHMM.md` — l'esito del **giro automatico** di ogni mattina (lun-ven
  07:30, launchd). Si scrive sempre, anche quando non c'è niente: è il battito, e
  `pnpm accounts` avvisa se l'ultimo ha più di due giorni. Zero token: nessuna chiamata
  a un modello, solo lettura di file locali — per questo gira **anche in un mese in cui
  il budget di Claude è esaurito**, che è il guasto che ha ucciso il radar del 2 ott 2026
- `eventi.md` — eventi e occasioni di relazione, a mano. Il giro non legge il calendario
  (costerebbe token, e un invito non dice chi è iscritto a un evento): legge questo file e
  avvisa quando una data è entro 14 giorni o un'iscrizione chiude entro 3
- `Labrador/` — la **cache** delle risposte di Labrador, una per file
  (`<account del book>_AAAAMMGG-<tipo>.md`), più `sub_id.md` con i Sub ID già risolti. Vedi
  sotto «Labrador: i numeri di oggi, un account alla volta»
- `Sintesi_Task_storico/` — **storia, non si continua.** Era una scansione a mano dei task
  da email, si è fermata dopo due giri: faceva lo stesso mestiere del `ACCOUNT.md`, e due
  posti per «cosa devo a questo cliente» divergono. Quel lavoro lo fa ora `/accounts`.

**Lo snapshot invecchia.** Oltre un mese e mezzo i numeri si citano come datati, mai come
correnti: `pnpm accounts` stampa l'età in testa.

### Labrador: i numeri di oggi, un account alla volta (25 nov 2026)

Labrador è un insieme di agenti interni Adobe (MCP `labrador`) che leggono CRM, Panorama e il
SUM dashboard e rispondono in giornata. **Non sostituisce PanoAI nel rinfresco del book**: la
vista sul portafoglio intero dal MCP non c'è (provato: elenco degli account assegnati,
panoramica, rinnovi del book — tre rifiuti). Quindi i prompt P0–P5 restano, e Labrador copre
lo spazio fra uno snapshot e l'altro, **per account**:

| Dove | Che cosa fa con Labrador |
| --- | --- |
| `/account-open` | una chiamata (renewal brief se c'è un rinnovo entro 180 gg, altrimenti la chat), o la cache se ha ≤ 7 giorni; riferisce ciò che è nuovo e gli scarti col Radar |
| `/account-close` | **nessuna chiamata**: prima di proporre una riga al Registro guarda nella cache se il CRM ha già la trattativa, e propone le correzioni del Radar |
| `/accounts rinfresca` | `accounts --labrador` sceglie a zero token fino a sei account con un rinnovo entro 120 gg e il brief assente o più vecchio di 30 gg; la sessione chiama, una alla volta |
| giro del mattino | **niente**: resta a zero token, e `pnpm accounts` mostra solo l'età dei brief accanto ai rinnovi |

**Che posto ha nella gerarchia delle fonti.** Le **tabelle** (entitlement, ARR, trattative,
utilizzo, casi) valgono come il Radar: numeri di sistema, con la data della risposta. Il
**testo** (AI Summary, strategia, innovazioni, profilo dal web) vale come un riassunto
automatico: spunto da verificare, mai un fatto nel registro. Un campo vuoto in Labrador
vuol dire «non lo sa», non «non c'è»: non cancella un rischio o una salute del Radar. I
limiti misurati sul primo account provato — non vede gli sforamenti, i concorrenti né il
team giusto — stanno in `/account-open`, passo 1bis.

## Che cos'è un `ACCOUNT.md`

Il registro operativo di un account: un file per cartella, `docs/<Account>/ACCOUNT.md`.
Non è un archivio e non è un dossier. Risponde a quattro domande e a nient'altro:
**dove siamo**, **chi ha la palla**, **qual è il prossimo passo**, **quali fatti
sappiamo e da quale fonte**.

Serve perché lo stato di un account oggi vive sparso in decine di thread di posta, e
ricostruirlo costa un'ora ogni volta che serve.

### La regola di quando si scrive

Si aggiorna il `ACCOUNT.md` **solo** se è cambiata una di queste quattro cose:

1. dove siamo,
2. chi ha la palla,
3. il prossimo passo,
4. è entrato un **fatto nuovo con una fonte**.

Una sessione in cui si è soltanto letto o spiegato **non scrive niente**. Questo
non è un dettaglio: un log che registra anche le sessioni di sola lettura diventa
illeggibile in tre mesi, e un registro che nessuno apre non serve a nulla.

## Protocollo di apertura

All'inizio di una sessione su una cartella di account, **senza che te lo si chieda**:

1. leggi `ACCOUNT.md` (se non c'è, vai a «Il primo `ACCOUNT.md` di un account»);
2. prendi la data di `aggiornato`;
3. cerca **da quella data** in cinque fonti (dettaglio in `/account-open`): **Outlook** e
   **Teams** — entrambi dal server MCP `centralino-adobe` (Outlook web, casella intera e
   archivio; il connettore Microsoft 365 non regge più il tenant Adobe dal 23 nov 2026) — le
   **trascrizioni** nella cartella `/Plaud` su Dropbox, **WhatsApp** via Centralino
   (nell'account `whatsapp-personale`, perché quel numero è il numero di lavoro; si cerca
   per **nome di persona**, non di cliente), e la **cartella dell'account**;
4. riferisci **in chat**, in poche righe: cosa è cambiato, cosa è bloccato, chi ha
   la palla, qual è il prossimo passo aperto;
5. **non scrivere ancora niente.** Una mail è una fonte, non un verdetto: l'aggiornamento
   si deposita dopo la conferma di chi lavora, non appena lo si legge.

## Protocollo di chiusura

Prima di concludere una sessione in cui è cambiata una delle quattro cose:

1. riscrivi **Dove siamo**, **Palla a**, **Prossimo passo**;
2. **aggiungi** i fatti nuovi, ognuno con fonte e data;
3. **aggiungi** una riga al log, in coda al registro o, se l'account ha il log in file
   mensili, in coda al `LOG-AAAA-MM.md` del mese in corso — il log è *append-only*: non si
   riscrive e non si riordina mai, nemmeno per pulizia. Ogni riga porta l'**identificativo** di dove
   sta la cosa: `thread <id>` per una mail, `Teams <data, chi>` per una chat,
   `WhatsApp <data, chi>`, `/Plaud/<file>.txt` per una trascrizione. Senza, ritrovarla
   costa cinque minuti;
4. aggiorna la data di `aggiornato`;
5. **mostra il diff prima di salvare.**

Il comando `/account-open` esegue l'apertura, `/account-close` la chiusura. Non aspettare
il comando: i due protocolli valgono comunque.

## Le regole che valgono

Ereditate dal repo perché sono regole di mestiere, non di grafica. Qui diventano
operative:

- **Un'affermazione è un'ipotesi, non un oracolo.** Vale per il committente, un
  collega, un verbale, un riassunto automatico. Un fatto entra nel `ACCOUNT.md`
  **solo con fonte e data**. Da «non trovato» si conclude «non confermato, da
  chiedere», mai «falso».
- **Gerarchia delle fonti**, in quest'ordine: artefatti approvati dal cliente →
  corrispondenza dell'account (**Outlook**; **Teams**, dove vivono molte decisioni
  operative che non arrivano mai in una mail; e **WhatsApp**, dove vivono le cose
  dette in fretta) → **trascrizioni** (cartella `/Plaud`
  su Dropbox) → cataloghi pubblici → web. Le **trascrizioni sbagliano i nomi
  propri** con regolarità: prima di scrivere un nome si risale al parlato o alla
  firma di una mail. E una trascrizione conta per un account solo se **quell'account è
  l'oggetto** della riunione: la ricerca per contenuto trova il nome di un cliente
  anche dentro riunioni che parlano d'altro, e quella è una traccia, non un fatto.
  Quella cartella contiene anche riunioni interne e colloqui: non si aprono.
- **Le dichiarazioni invecchiano.** Ogni fatto porta la sua data. Un fatto su cui
  si sta per costruire qualcosa, se ha più di qualche mese, si marca `da
  riverificare` invece di ripeterlo come corrente.
- **Un fatto superato non si cancella**: si marca `superato il <data>` e accanto si
  mette il nuovo con la sua fonte. Serve a sapere che su quel punto si era detto
  altro — e a chi lo sta ancora usando in riunione.
- **La sintesi è dove si rompono i fatti.** L'installato e i numeri di consumo si
  rileggono dal footprint riga per riga; il `ACCOUNT.md` non è la fonte di sé stesso.
- **Le cose da sapere prima si dicono prima.** Un vincolo dichiarato da noi vale
  molto più dello stesso vincolo scoperto dall'IT del cliente un mese dopo.
- **Dove due fonti sono in conflitto, si riporta il conflitto** e si chiede, invece
  di scegliere in silenzio.

## Riservatezza — la regola secca

Le cartelle di account sotto `docs/` sono **ignorate da git** (`docs/.gitignore` è
fail-closed: ignora tutto e riammette i soli documenti della Factory). Quindi:

- dentro un `ACCOUNT.md` si scrivono **nomi di persone, ruoli, identificativi,
  numeri di contratto e di consumo**: è il suo scopo;
- **niente di tutto questo si copia in un file tracciato** — non negli `HANDOVER`,
  non nel `README`, non in una spec, non in questo file. Un `ACCOUNT.md` non si cita
  per estratto in un documento tracciato: si cita per rimando;
- non si aggiunge **mai** una riga `!` a `docs/.gitignore` per un documento di
  cliente. Il gate `pnpm audit:docs` controlla entrambe le direzioni;
- non si committa nulla da `docs/<Account>/`, nemmeno un markdown che «è solo una
  nota»;
- e vale anche al contrario: l'account WhatsApp che porta il lavoro **mescola lavoro
  e vita privata**. Nel registro entra solo ciò che riguarda l'account; il resto non
  si cita, non si riassume e non si commenta.

## Il confine con quello che esiste già

Quattro cose si somigliano e non vanno confuse, se no nascono doppioni che
divergono:

| Dove | Che cos'è | Quando |
| --- | --- | --- |
| `docs/<Account>/ACCOUNT.md` | lo **stato operativo** vivo dell'account | sempre, è la base |
| skill `dossier` | la preparazione di **un incontro**, come pagina gated | quando c'è una data in calendario |
| `PANEL-*.md` | la revisione di **un deliverable** prima della consegna | prima di un handover |
| memoria (`MEMORY.md`) | i **fatti durevoli trasversali** — la regola, non il caso | quando impari una regola |
| `docs/HANDOVER*.md` | lo stato **ingegneristico della Factory** | mai per un caso d'account |

Il dossier **si alimenta** dal `ACCOUNT.md`, non lo sostituisce e non lo duplica.
Quando da un account nasce un contenuto, il verso è uno solo:
`ACCOUNT.md` → `EXPERIENCE-BRIEF.md` → skill `/experience-design`.

## Il primo `ACCOUNT.md` di un account

Non si creano in blocco: nasce alla prima sessione su quell'account. Si costruisce
da ciò che c'è — materiale nella cartella, thread di posta, memoria — **si dichiara
la fonte di ogni riga**, e si fa approvare prima di salvarlo. Quello che non si sa
si scrive `da chiedere`, non si inventa e non si lascia vuoto.

## Il template

```markdown
# <Account> — account
<identificativi: ECC ID, ragione sociale se serve> · aggiornato <gg mmm aaaa>

## Installato
Numeri e struttura → Radar: `Adobe/Radar/Mappa_Account/Anagrafica_account.md`
<solo ciò che il Radar non sa, con la sua fonte e data>

## Chi è chi
Dominio: <dominio.com> · grafo aggiornato <gg mmm aaaa>

Contatti del cliente
- <funzione> · <Nome Cognome> · <indirizzo> · ultimo scambio <data> · <tema> · <scrivi tu | passa dall'AE> — <motivo>

Team Adobe → Radar: `Adobe/Radar/Mappa_Account/Anagrafica_account.md`
- <solo ciò che il Radar non sa: come si comporta questa persona, non come si chiama>

## Vincoli e vocabolario
<ciò che cambia come si parla a questo cliente: divieti, sensibilità,
parole che usano loro e che vanno usate. «da chiedere» se non si sa.>

## Caso · <nome del caso>
Dove siamo — <due righe, non più>
Palla a — <ruolo> · dal <data>
Prossimo passo — <azione> · entro <data>

Fatti verificati
- <fatto> · <fonte>, <data>
- <fatto superato> · superato il <data> → <fatto nuovo> · <fonte>, <data>

Log (append-only)
<aaaa-mm-gg>  <cosa è stato fatto> · thread <id> | Teams/WhatsApp <data, chi> | /Plaud/<file>.txt
```

Note sul template:

- **Ogni file dell'account si legge al 100% da una nuova sessione** (BINDING, 20 dic
  2026): `ACCOUNT.md`, ogni `CASO-*.md` e ogni `LOG-*.md` stanno sotto **1500 righe, 48 KB
  e 1800 caratteri per riga**, lo stesso contratto degli HANDOVER. Si misura con
  `python3 scripts/account-size.py <Account>`. Un registro oltre il limite non è un file
  lungo: è un file che la sessione successiva legge a metà senza saperlo.
- **Un file per cliente, i casi come sezioni, finché il contratto regge.** Quando un file
  lo supera si divide in chiusura (`/account-close`, passo 4): prima il log in
  `LOG-AAAA-MM.md` mensili, tagliati in sequenza; poi i casi grandi in `CASO-<slug>.md`, con
  la **testata viva** (`Dove siamo`, `Palla a`, `Prossimo passo`) che resta nel registro,
  perché è lì che la legge `pnpm accounts`. Prima del limite è cerimonia: si divide quando
  si tocca il tetto, non prima, come è successo a `HANDOVER.md`.
- **Ogni riga di log nata da una mail porta l'identificativo del thread**, non solo
  la data. Senza, ritrovarla costa cinque minuti; con, dieci secondi.
- **Le date in chiaro, mai relative.** «il mese scorso» non si legge a febbraio.
- Un caso chiuso non si cancella: la sezione resta con `Dove siamo — chiuso il <data>`.

## Il grafo dei contatti — si ricava, non si compila

La sezione «Chi è chi» non è una rubrica tenuta a mano: una rubrica a mano diverge in tre
settimane, come ogni cosa che dipende da chi si ricorda di aggiornarla. Si **ricava dalla
posta e da WhatsApp**, una volta a settimana per account, e ogni riga porta la sua data.

**Le tre ricerche** — due sulla posta (`centralino-adobe`, `adobe_mail_search`)
e una su WhatsApp, che non è un ripiego della posta ma una fonte sua:

1. `from_addr: <dominio del cliente>` → **chi di quel cliente ha scritto in un thread tuo**,
   con data e tema dell'ultimo scambio. Questo è il grafo.
2. `from_addr: <tuo indirizzo>` + `to_addr: <indirizzo del contatto>` → i thread in cui
   **tu hai scritto e lui c'era**. Serve a datare la tua ultima uscita verso quella persona.
3. **WhatsApp** (Centralino, account `whatsapp-personale`), cercando **il nome di ogni
   contatto** del grafo e dei referenti che l'account nomina. Chi scrive lì è il contatto
   più caldo che hai, e la posta non lo vede: un referente può risultare fermo a mesi fa
   nella casella e averti scritto ieri sul telefono. Un ultimo scambio trovato qui **vale
   come quello della posta** e aggiorna la data della riga.

⚠️ **Due limiti misurati il 13 ott 2026, da conoscere prima di fidarsi del grafo.**

- **La ricerca gira sulla tua casella.** Quindi un contatto del cliente con cui non hai mai
  condiviso un thread è **invisibile**, anche se l'AE lo sente ogni settimana. Il grafo dice
  «chi conosci tu», non «chi c'è»: da un grafo magro non si conclude «non conosciamo
  nessuno», si conclude «chiedi all'AE».
- **Il filtro `recipient:` non distingue il destinatario diretto da chi era in copia**
  (misurato sul vecchio connettore; `to_addr` di `centralino-adobe` diventa il KQL `to:`, che
  **non è ancora stato rimisurato**: fino ad allora vale la stessa prudenza). Tre
  contatti dello stesso cliente restituiscono gli stessi cinque messaggi di un thread di
  gruppo, il cui testo è indirizzato a un quarto. Quindi **«gli hai scritto tu» non è calcolabile** da
  questa fonte, e non va dichiarato: si dichiara la co-presenza, che è ciò che si misura.

**La regola del destinatario**, costruita su ciò che si misura davvero:

- **scrivi tu** — il contatto **ti ha scritto lui** (compare come mittente nella ricerca 1,
  **o ti ha scritto su WhatsApp**: ricerca 3) e l'ultimo scambio è entro **~120 giorni**. È il
  fatto forte: ha scritto dove c'eri tu, di recente. Su WhatsApp è ancora più forte — ha il
  tuo numero e l'ha usato — e **attenzione a chi ha scritto**: l'«Oggetto» è la
  conversazione, il «Da» può essere il tuo numero.
- **passa dall'AE** — in tutti gli altri casi, e il motivo si dice:
  - **lo conosci di rimbalzo** — il nome arriva dentro una mail inoltrata dall'AE, non da un
    suo messaggio (è il caso di chi scrive all'AE e non a te);
  - **è freddo** — ultimo scambio oltre i 120 giorni;
  - **la funzione non compra i tuoi prodotti** — acquisti, cybersecurity, legale. Questo è un
    **giudizio dichiarato**, non un dato: si scrive come giudizio, e vince sul dato quando i
    due dicono cose diverse (un contatto di cybersecurity che ti ha scritto ieri resta
    «passa dall'AE»).

**La regola si dichiara sempre, col motivo.** «Ultimo scambio a luglio, lo conosci di
rimbalzo» è l'informazione che fa decidere; «passa dall'AE» da solo è un oracolo.

**Niente nome inventato.** Un contatto entra solo se è stato **visto** in un thread. Se di un
account non si conosce nessuno, non si costruisce un'apertura: si scrive che manca il
contatto, e lo si chiede all'AE.

## Un'email si consegna come bozza, e la bozza è BEN FORMATTATA (19 ott 2026)

Regola generale, vale per ogni sessione e per ogni mail — non solo per quelle d'account.
Chiedere «scrivi un'email» non vuol dire «scrivi il testo in chat»: vuol dire **aprire in
Outlook una bozza modificabile, con il formato di casa già dentro**. Testo piatto, con
l'impaginazione lasciata a chi la manda, non è una consegna.

**Un comando solo**, e fa tutto:

```
python3 docs/Claude/email.py bozza.md --bozza \
    --a "tizio@adobe.com" --cc "caio@adobe.com,sempronio@adobe.com" \
    --oggetto "Oggetto della mail"
```

Il sorgente è un markdown minimo (`## titoletto`, `1.`, `- `, righe `| etichetta | valore |`,
`**grassetto**`); il generatore applica da sé il corpo a **11pt con interlinea 1,15** e i tre
costrutti che il motore di Word non regge (tabelle senza bordi, titoletti come paragrafi in
grassetto, niente `<ol>`/`<ul>`). La bozza si apre, **non si invia**.

**Il carattere è Aptos, per tutte** (22 dic 2026), colleghi e clienti: è il carattere di
composizione di Outlook ed è su ogni Microsoft 365, quindi chi riceve vede quello che vedi tu.
Il generatore lo dichiara sempre, perché un documento HTML completo non eredita il carattere
di composizione e senza esce in Times.

**Perché questa strada e non il connettore.** Microsoft 365 qui è in **sola lettura**: manca
`Mail.ReadWrite`, quindi `outlook_create_draft` risponde **403**; e anche avendolo, rifiuta
l'HTML che porta `style=`, quindi il nostro formato non ci passerebbe comunque. Sono due
chiamate buttate a ogni giro: non si ritenta.

**La cosa che non è ovvia.** La proprietà `content` di un `outgoing message` **rende
l'HTML**, non lo mostra come testo: per questo il corpo formattato ci va dentro direttamente
e il paste a mano non serve più. ⚠️ Il readback inganna — `content of msg` restituisce i
**tag**, e sembra che Outlook li tratti letteralmente. L'unico modo di saperlo è
**fotografare la finestra** e guardarla. Vale come metodo, non solo qui: quando lo strumento
dice una cosa e il risultato ne dice un'altra, si guarda il risultato.

Due cose le fa Outlook da sé: **accoda la firma** (quindi nel sorgente non si scrive) e
**salva la bozza** — in AppleScript niente `save`, che su Mac vuole un percorso file e
fallisce con −1701.

⚠️ **`every outgoing message` non è l'elenco delle bozze**: enumera tutta la posta in uscita
storica, centinaia di messaggi. Non ci si cicla sopra per cancellare, nemmeno filtrando per
oggetto.

## Un testo da incollare va negli appunti, non solo in chat (21 dic 2026)

Un messaggio Teams, una risposta da incollare in un CRM, un paragrafo per un documento:
quando la persona deve **incollarlo altrove**, il testo **non si consegna solo nel
terminale**. Lì spesso non si seleziona, e quando ci si riesce porta con sé gli a capo
del terminale e gli asterischi del markdown. Si consegna così:

```
python3 docs/Claude/appunti.py - <<'EOF'
testo in markdown minimo (**grassetto**, - elenchi, 1. elenchi)
EOF
```

Lo script mette negli appunti **HTML e testo semplice insieme**: Teams e Word incollano
grassetti ed elenchi veri, i campi semplici prendono il testo pulito. Poi **rilegge gli
appunti** e stampa `testo ✓ · html ✓`: è la prova che il testo c'è, non l'eco di quello
che si è mandato. In chat si mostra comunque il testo, perché la persona lo legga prima
di incollarlo. Una mail invece non passa da qui: si apre come bozza con `email.py`.

## Un video del prodotto dal vivo si gira da qui (19 nov 2026)

Quando un account chiede di **vedere** il prodotto rispondere («mandagli un video di Coworker
su Target»), il video non si chiede a un collega: si gira nella sessione d'account, **senza
Claude in Chrome**. Il server Playwright MCP apre un Chromium suo (per questo sembra una
finestra ospite), la persona fa il login una volta, Claude scrive i prompt, cattura i
fotogrammi e monta con `scripts/video-demo/rendi.sh`. Il metodo intero, con le regole del
montaggio e le trappole già pagate, sta in
**`skills/experience-design/references/video-demo-dal-vivo.md`** e si legge prima di aprire
il browser. Tre cose valgono anche qui:
- si gira nell'**org demo**, mai in quella del cliente;
- i fotogrammi si **guardano** prima di montare: l'org demo è condivisa e Coworker può
  mostrare attività e nomi di altri clienti;
- il video **si mostra alla persona** prima che parta, come una bozza di mail.

## Cosa non fare, qui

- **Non inviare posta**: si preparano bozze, l'invio è un gesto umano.
- **Non toccare `apps/`, `packages/`, `supabase/`** da una sessione d'account: se
  il lavoro è diventato un'experience, è un altro mestiere e ha il suo guardiano.
- **Non committare** da una cartella cliente (vedi «Riservatezza»).
- **Non riempire il log** con righe di cortesia: vale la regola delle quattro cose.
