---
description: "Chiude un account: deposita lo stato nel registro — dove siamo, chi ha la palla, i fatti nuovi con la fonte — mostrando il diff prima di scrivere. Uso: /account-close [<Account>]"
argument-hint: "[<Account>]"
---

Deposita nel registro quello che è emerso. Le regole di contenuto e il template stanno in
**`docs/CLAUDE.md`**, già in contesto se la sessione è sotto `docs/`.

Argomento ricevuto: `$ARGUMENTS`

## Quale account
Come per `/account-open`: dall'argomento, altrimenti dalla directory di lavoro, altrimenti
si chiede. Se il registro non esiste ancora, questo non è il comando giusto: lo crea
`/account-open`.

## 1 — Decidi se si scrive
Si scrive **solo** se è cambiata una di queste quattro cose:

1. dove siamo,
2. chi ha la palla,
3. il prossimo passo,
4. è entrato un **fatto nuovo con una fonte**.

Se nessuna è cambiata — una sessione di sola lettura o di sola spiegazione — **dillo e non
scrivere**. È il comportamento giusto, non una rinuncia: un log che registra anche le
sessioni in cui non è successo niente diventa illeggibile in tre mesi.

## 2 — Prepara le modifiche
- riscrivi **Dove siamo** (due righe, non più), **Palla a**, **Prossimo passo**;
- **aggiungi** i fatti nuovi, ognuno con fonte e data. Un fatto che ne supera uno vecchio
  non lo cancella: marca il vecchio `superato il <data>` e metti accanto il nuovo;
- **aggiungi** una riga al log, in coda, con la data in chiaro e l'identificativo del
  thread se nasce da una mail. Se l'account ha il log in file mensili (`LOG-AAAA-MM.md`),
  la riga va in coda a quello **del mese in corso**, e a inizio mese se ne apre uno nuovo;
  altrimenti in coda al registro. Il log è **append-only**: non riscriverlo e non
  riordinarlo, nemmeno per pulizia;
- aggiorna `aggiornato` alla data di oggi;
- se un caso è chiuso, la sezione resta con `Dove siamo — chiuso il <data>`;
- se una domanda è stata risolta, togli la riga da **Da chiedere** e spostala nei fatti,
  con la fonte che l'ha risolta.

## 3 — Mostra il diff e aspetta
Mostra le righe che cambiano **prima** di salvare. Poi scrivi.

## 4 — Controlla la leggibilità (contratto, BINDING)
**Ogni file che una nuova sessione legge deve essere leggibile al 100%**: con una sola `Read`,
per intero, senza troncamenti. Il contratto è lo stesso di `/handover`, e vale per
`ACCOUNT.md`, ogni `CASO-*.md`, ogni `LOG-*.md` e i file del Radar toccati in chiusura
(i `Registro_*.md` e `eventi.md`):

- **≤ 1500 righe · ≤ 48 KB (49152 byte) · ≤ 1800 caratteri sulla riga più lunga.**

Si misura, non si stima: `python3 scripts/account-size.py <Account>` (esce con 1 se un file è
fuori). Un registro da 226 KB, come ce n'era uno il 20 dic 2026, una nuova sessione non lo legge: ciò
che sta oltre il limite, per lei, non esiste.

Se un file è fuori contratto, **si divide in questa chiusura**: il piano si mostra insieme al diff
del passo 3, e si scrive dopo l'ok. È uno spostamento, non una riscrittura. In quest'ordine:
1. **il log** esce in file mensili `LOG-AAAA-MM.md`, **tagliati in sequenza** (una riga di data
   vecchia scritta a novembre resta nel file di novembre): non si riordina niente. Nel registro
   resta la sezione `## Log (append-only) → LOG-AAAA-MM.md` con l'elenco dei file;
2. **i casi grandi** escono in `CASO-<slug>.md`. Nel registro resta la **testata viva** —
   `Dove siamo`, `Palla a`, `Prossimo passo`, `Secondo passo`, nelle righe subito sotto il
   titolo — e la riga di rimando. `pnpm accounts` legge dal registro **solo** `aggiornato`, i
   titoli `## Caso ·`, `Palla a —`, `Prossimo passo —` e i contatti di «Chi è chi»: quelle
   righe non si spostano mai. Le righe `(superati …)` vanno nel CASO, **dopo** la testata;
3. **un CASO oltre soglia** porta i fatti più vecchi in `CASO-<slug>-storia.md`, con il rimando;
4. **una riga oltre 1800 caratteri** (succede con le celle `Stato` che accumulano storia) si
   spezza: la storia superata va nel file del caso, nella riga resta lo stato corrente.

Poi si verifica, sempre: **nessuna riga persa** (confronto delle righe prima e dopo), **parsing
di `pnpm accounts` invariato** sull'account, `account-size.py` a zero, e **una `Read` intera del
registro** che arrivi all'ultima riga.

## 5 — Se è emerso un segnale, proponilo al Radar

Il prompt del Radar lo dice da sé: PanoAI **non** copre l'utilizzo rispetto
all'entitlement, e «quei segnali il radar li prende da email, Plaud e ticket» — che è
esattamente ciò che l'apertura ha appena letto. Quindi quando una sessione fa emergere un
segnale nuovo — uno sforamento, un bisogno dichiarato, un prodotto nominato dal cliente,
un rinnovo a rischio per una ragione che Panorama non sa — **proponi una riga** in
`docs/Adobe/Radar/Registro_opportunita.md`:

`| ID | Primo segnale | Account | Opportunità | Prodotto | Stato | Ultimo aggiornamento | Fonte | Decisione Antonio |`

Le celle restano **corte** — Opportunità e Fonte sotto i ~250 caratteri, Stato sotto i ~350 —
perché quel file sta nel contratto di leggibilità del passo 4. Quando una riga si aggiorna, lo
stato nuovo **sostituisce** quello vecchio nella cella, e il vecchio va **parola per parola** in
`Registro_opportunita_storia.md` sotto il suo ID: non si annida «(superato …: «…»)» nella cella.
Una riga chiusa (vinta, firmata, premessa caduta) si sposta in `Registro_opportunita_archivio.md`.
Nessun «|» nel testo di una cella, nemmeno con l'escape: chi divide le colonne sul «|» sbaglia
colonna, e la prima a riceverne il testo è la Decisione. Al suo posto «∣».

Tre regole, e la prima è assoluta:
- **la colonna «Decisione Antonio» non si tocca mai.** È il posto dove una persona scrive
  SÌ / NO / DOPO, e il Radar è progettato per rispettarla. Su una riga nuova si lascia
  **vuota**; su una riga esistente non si riscrive, nemmeno per «aggiornarla»;
- in `Fonte` va **dove sta la prova**: `thread <id>`, `Teams/WhatsApp <data, chi>`,
  `/Plaud/<file>.txt`. Un segnale senza fonte non si scrive;
- **proponi, non scrivere d'iniziativa**: mostra la riga e aspetta. Una riga in quel
  registro diventa una conversazione commerciale, e non la si apre per conto di qualcuno.

Se il prodotto **non è eleggibile** per il piano (Goal Sheet), scrivilo nella riga: è
un'occasione di relazione o uno spunto per un collega, non attainment. Confonderli porta a
lavorare su cose che non contano. L'elenco si rilegge dal Goal Sheet in vigore, che dal
FY27 ha anche dei **tetti**. Vale lo stesso per gli account che
`Mappa_Account/Patch_FY27.md` mette **in un'altra patch**: lì la riga giusta non è un
segnale commerciale, è il passaggio — a chi, entro quando, con quale documento.

**Prima di proporla, il controllo col CRM.** Apri la cache di Labrador che l'apertura ha
lasciato (`docs/Adobe/Radar/Labrador/<account del book>_*-chat.md` o `-brief.md`) e guarda
se in Dynamics esiste già una trattativa su quel prodotto. In chiusura **non si chiama
Labrador**: si usa la cache, e se manca, la riga si propone senza il controllo e lo si dice.
- **C'è già** → la riga non nasce come nuova: si aggancia a quella trattativa, con nome,
  stage e data di chiusura nello Stato e il link Dynamics in `Fonte`. Una seconda riga sullo
  stesso prodotto è un doppione, e l'AE lo legge come se non avessimo guardato il CRM;
- **non c'è**, e il brief non lo vede (uno sforamento, un concorrente, un bisogno detto in
  riunione) → è esattamente il segnale che il Registro esiste per raccogliere, e la riga lo
  dichiara: «non in CRM al <data della cache>».

## 5ter — Se un numero del Radar è risultato sbagliato, proponi la correzione

Se in apertura Labrador ha dato un numero **più recente e diverso** da quello del Radar
(una riga di ARR, un prodotto che lo snapshot non aveva, una data di contratto), proponi la
correzione nel file del Radar che lo possiede — `Anagrafica_account.md` per ARR e prodotti,
`Panorama_*.md` per rinnovi e rischi — con la fonte accanto: `Labrador <tipo> <data>`.
**Proponi, non scrivere**, e non copiarlo nel registro: il numero vive in un posto solo.
Un rischio o una salute che Labrador dà vuoti **non** cancellano quelli del Radar: vuoto
vuol dire «non lo sa», non «non c'è».

## 5bis — Le aperture a cui è stato detto SÌ: chiedi l'esito

Le righe con id `A-AAAAMMGG-N` sono le **aperture** proposte dal giro della mattina, e dal
20 dic 2026 stanno in file mensili, `docs/Adobe/Radar/Registro_aperture_AAAA-MM.md` (prima erano
dentro `Registro_opportunita.md`: `pnpm accounts` li legge tutti). Quelle con `SÌ` nella colonna della decisione sono conversazioni che
**dovevano partire**, e il sistema non sa come sono andate: è il punto in cui il giro di
ritorno si chiude, o muore nel limbo.

Quindi, per l'account che stai chiudendo, cerca le righe `A-` con decisione `SÌ` e **chiedi
l'esito di ognuna**: è partita? che cosa ha risposto? Poi:

- se la conversazione ha prodotto qualcosa — un incontro, una richiesta, un'obiezione —
  quello è un **fatto nuovo con fonte e data**: va nel caso del registro, come tutti gli
  altri, e la riga dell'apertura si aggiorna nello **Stato** (non nella decisione);
- se non è partita, chiedi se vale ancora: `DOPO` sarebbe stata la risposta giusta, ma
  **la colonna non si riscrive** — si annota nello Stato e si decide insieme;
- se è partita e non ha avuto risposta, **non è un no**: è un follow-up, e vive come
  prossimo passo nel caso.

⚠️ Vale anche qui la regola assoluta: **la colonna «Decisione Antonio» non si tocca**.
Si legge, si chiede, si scrive altrove.

## 6 — Se è emerso un evento con una data, proponilo in `eventi.md`

Il giro automatico di ogni mattina **non legge il calendario** (costerebbe token, e un
invito non dice chi è iscritto a un evento): legge
`docs/Adobe/Radar/eventi.md`, e avvisa quando una data è entro 14 giorni o un'iscrizione
chiude entro 3. Quel file lo riempie una persona a mano — ed è la parte fragile, perché i
gesti manuali decadono: è così che è morta `Sintesi_Task`.

Quindi quando in una sessione emerge un evento con una data — un forum, un Adobe Day, una
cena executive, un workshop, una scadenza di iscrizione — **proponi la riga**:

`| data | evento | account coinvolti | scadenza iscrizione | note |`

- le date in ISO o in chiaro, `—` dove non si sa, **mai una data inventata**;
- in `note` la **fonte** (`thread <id>`, `Teams <data, chi>`) e ciò che resta da chiarire —
  tipicamente **chi dei nostri referenti è nella guest list**, che è la differenza fra
  sapere che c'è un evento e avere due incontri a margine;
- se l'evento c'è già, **non si duplica**: si aggiorna la riga esistente;
- un evento passato **non si cancella**: resta come storia, e il giro lo ignora da sé.

Come per il registro delle opportunità: **proponi, non scrivere d'iniziativa.**

## 7 — Riordina la cartella dell'account

Una cartella d'account si sporca da sé: il 23 ott 2026 quella di Enel aveva 27 elementi in
radice — contratti firmati, export di sistema, analisi nostre, consegnati e screenshot allo
stesso livello, con quattro convenzioni di nome diverse. Riordinarla è un gesto meccanico, e
i gesti meccanici affidati alla memoria decadono: per questo sta qui, nella chiusura.

**Si lancia in dry-run e si guarda il piano:**

```
python3 scripts/account-tidy.py <Account>
```

Poi, se il piano convince: `--esegui`, e `--tag` se l'account ha una cartella Teams
dichiarata in `docs/Adobe/Radar/teams_cartelle.md`.

La tassonomia e la convenzione di nome stanno scritte in testa allo script, che è la fonte
di verità; qui bastano le tre regole che non si deducono:

- **`output/` è il «consegnato»** della tassonomia. Il nome resta `output` perché è il
  percorso che i generatori in `build/` hanno scritto dentro: rinominarlo romperebbe ogni
  builder di ogni account per guadagnare una parola.
- **Ciò che è già su Teams non si rinomina.** Rinominare un file sincronizzato su SharePoint
  ne crea uno nuovo e rompe i link già girati ai colleghi. Lo script lo rileva e lascia il
  nome com'è.
- **Il tag blu dice «le due copie sono la stessa».** Dove differiscono, lo script **toglie**
  il tag invece di metterlo: un blu su due file diversi è un'informazione falsa, e su Enel
  ce n'era già uno.

⚠️ **Le divergenze con Teams non le risolve lo script**: le stampa. Quale delle due copie
valga lo decide una persona, perché la più recente non è sempre quella giusta.

**Se nella sessione si è girato un video demo** (`video-demo-dal-vivo.md`): il `.mp4` finale va
in `output/` e nella cartella Teams; la cartella `.playwright-mcp/` con migliaia di fotogrammi
si **propone** di cancellarla, mostrandone il peso. Non si cancella da sé: una scena da
rimontare si rifà da lì, e girarla di nuovo costa dodici minuti e un login. Nel log entra una
riga sola: quale video, su quale prodotto, a chi è andato.

## 8 — Chiudi
Stampa il percorso del file e le righe aggiunte. Se hai toccato file **fuori** da `docs/`,
dillo e lascia decidere: da qui non si committa.
