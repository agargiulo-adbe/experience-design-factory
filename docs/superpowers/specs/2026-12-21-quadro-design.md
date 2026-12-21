# `/quadro` — il quadro delle attività d'account · design (21 dic 2026)

## Perché
Un quadro dei deal prioritari costruito a mano in una sessione ha perso voci senza che
nessuno lo decidesse: un'experience in preparazione, un incontro in sede senza cartella,
un MVP via partner, una gara classificata bassa e poi sparita in un taglio. Ha anche messo
in testa rinnovi che segue un altro ruolo, un'idea nostra trattata come trattativa, righe
che esistevano solo nel CRM. La causa comune: **nessun inventario chiuso**. Le voci
entravano nel ragionamento e ne uscivano senza una decisione esplicita.

## Obiettivo
Come un brief del mattino, ma per il lavoro d'account: **le attività da fare, in ordine di
quando vanno fatte**, con la garanzia che **nessuna voce sparisce senza una decisione
visibile**. Due viste dello stesso giro:
- **(a) per chi lavora, ogni mattina** — corta, con il diff dal giorno prima (costruita prima);
- **(b) per il checkpoint con la manager** — le voci raggruppate per account con il
  vocabolario del suo foglio (Focus High/Medium/Low/Null, Riassegnazione) e lo scarto
  fra il suo foglio e il quadro.

Non-obiettivi: non sostituisce `/account-open` (che legge le fonti di **un** account), non
scrive nei registri d'account, non giudica il contenuto delle trattative.
Anti-obiettivo: un quadro che esce anche quando le voci in ingresso non tornano.

## Approcci
1. *Solo sessione* — il modello rifà l'inventario a ogni giro. Scartato: è il guasto da cui
   nasce il comando.
2. *Un modo `--quadro` dentro `accounts.ts`* — più rapido, ma lo script del giro del mattino
   (1170 righe) diventa ~1600 e ogni ritocco del quadro tocca il giro.
3. **Scelto: `scripts/quadro.ts` sopra `scripts/lib/registri.ts`.** I lettori di
   `accounts.ts` si spostano nella libreria (uscita di `accounts` identica byte per byte su
   tutti i modi, verificata su una copia del Radar); `accounts` e `quadro` sono due viste
   dello stesso lettore.

## Come funziona
**Strato deterministico (script, zero token).** `pnpm quadro` costruisce l'inventario da:
casi aperti dei registri, segnali del Registro opportunità, aperture recenti, trattative e
rinnovi del Radar, eventi, experience in `apps/` toccate negli ultimi 45 giorni, cartelle
d'account modificate negli ultimi 30, gruppi della patch senza cartella, e le **voci vive**
che la sessione aggiunge (`Radar/quadri/vive.md`). Ogni voce ha un **ID stabile** derivato
dalla fonte (`C:` caso, `S:` segnale, `O:` trattativa, `R:` rinnovo, `E:` evento, `X:` app,
`D:` cartella, `G:` gruppo, `A:` apertura, `V:` viva).

**Classificazione con regole scritte.** Il meccanismo sta nello script (tracciato); i valori
— quali account sono high-touch, quali rinnovi hanno una strategia, gli override — stanno
in `Radar/quadri/regole.md` (git-ignorato: contiene nomi). Classi: **P1** (azione con una
data entro tre settimane, o scaduta), **high-touch** (sezione fissa per i programmi), **P2**,
**passaggi** (account usciti dalla patch con casi aperti), **presidio**, **escluse** (sempre
con il motivo). Regole fisse: i rinnovi sono del Renewal Specialist salvo strategia; una
riga solo-CRM senza passi nei registri non è P1; un'idea nostra non è una trattativa; una
voce dentro un caso aperto dello stesso account si assorbe nel caso, dichiarandolo.

**Gate di completezza.** Voci in ingresso = classificate + escluse con motivo, ID unici.
Ogni voce presente nel giro precedente e assente oggi si dichiara: chiusa (caso chiuso,
apertura decisa, voce viva chiusa, uscita dichiarata in `regole.md`) o **persa**. Una voce
persa resta nel giro salvato finché qualcuno non ne dichiara l'uscita. Se il gate non torna
lo script esce con codice 3 e lo dice in testa.

**Strato vivo (sessione `/quadro`).** Calendario delle prossime sei settimane, posta e Teams,
WhatsApp, trascrizioni dall'ultimo giro, con un budget per fonte. Ogni voce nuova entra nello
**stesso** inventario come riga di `vive.md`, con la fonte; una voce entra solo se il thread
è stato ricontrollato. Le fonti non lette si dichiarano cieche. Ogni frase che esce dal quadro
verso altri passa dalla tabella delle affermazioni (frase · fonte · grado).

**Uscita (a).** Testata corta (conteggi, gate, fonti cieche, forma delle settimane), P1 per
data d'azione con il **comando successivo** già scritto, high-touch, P2, passaggi, presidio,
chiuso da ieri, cambiate da ieri, escluse per motivo. `--salva` scrive
`Radar/quadri/AAAAMMGG.md` e `.json`; il giro del mattino lo lancia.

**Uscita (b).** `pnpm quadro --focus`: una riga per account con Focus derivato (P1 e
high-touch → High, P2 → Medium, presidio → Low, solo escluse → Null, passaggi →
Riassegnazione) e il confronto con il Focus dichiarato dalla manager in `regole.md`.

## Lasciato a chi costruisce
Soglie (21 giorni per il P1, 45 per le app, 30 per le cartelle, 180 per i rinnovi) come
costanti in testa allo script; formato esatto delle tabelle di `vive.md` e `regole.md`,
documentato nella testata dei file che lo script crea.
