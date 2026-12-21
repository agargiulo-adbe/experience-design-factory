---
description: "Il quadro delle attività d'account in ordine di quando vanno fatte: l'inventario chiuso dello script, più calendario, posta, Teams, WhatsApp e trascrizioni dall'ultimo giro; nessuna voce sparisce senza un motivo. Uso: /quadro [focus]"
argument-hint: "[focus]"
---

Dai il quadro delle attività. Argomento ricevuto: `$ARGUMENTS`

È il brief del mattino del lavoro d'account: **che cosa va fatto, in ordine di quando va
fatto**. La garanzia che conta più dell'ordine: **ogni voce entrata finisce in una classe o
fra le escluse con il motivo**, e una voce che c'era all'ultimo giro e oggi no si dichiara.
Un quadro costruito a memoria perde le voci in silenzio: è il guasto da cui il comando nasce.

Il design sta in `docs/superpowers/specs/2026-12-21-quadro-design.md`.

## 0. Il vocabolario, prima di tutto
- **P1** è la **priorità massima**: un'azione con una data entro tre settimane, o scaduta da
  meno di una. Non è un periodo e non è un prompt.
- La priorità si dà per **quando si agisce**, non per la data del contratto né per il valore.
- **I rinnovi li porta il Renewal Specialist.** Entrano solo quelli con una strategia da fare
  oggi, dichiarati in `regole.md` § Rinnovi con strategia.
- **Un'idea nostra non è una trattativa.** **Una riga solo-CRM** senza passi nei registri non
  è P1.
- I programmi **high-touch/POD** hanno la loro sezione e non concorrono con i deal.

## 1. L'inventario — lo script, zero token
`pnpm --silent quadro` (da qualunque cartella del repo). Legge i casi aperti dei registri,
il Registro opportunità, le aperture, il Radar (trattative, rinnovi, patch, Goal Sheet), gli
eventi, le experience in `apps/` toccate di recente, le cartelle d'account modificate, i
gruppi della patch senza cartella, e le voci vive di `docs/Adobe/Radar/quadri/vive.md`.

Guarda la testata: **Gate**, **fonti cieche**, **diff** col giro precedente. Se ci sono
voci **PERSE**, il quadro non è completo: per ognuna cerca la ragione (caso chiuso a voce,
riga spostata, account riassegnato) e **proponila** all'utente prima di scriverla in
`regole.md` § Uscite. Non dichiarare un'uscita che non hai verificato.

## 2. Le fonti vive — la sessione, con un budget
Si legge **dall'ultimo giro** (la data del `.json` più recente in `Radar/quadri/`), non da
sempre. Budget indicativo per giro, da dichiarare se si sfora:

| Fonte | Come | Budget |
| --- | --- | --- |
| **Calendario** · 6 settimane | Outlook web in Playwright, vista settimana lavorativa, «Vai alla settimana successiva», `aria-label` degli eventi | una passata; si scrive in `Radar/quadri/calendario.md`, una riga `- AAAA-MM-GG HH:MM titolo (organizzatore)`, le assenze con `PTO` |
| **Posta** | `centralino-adobe` `adobe_mail_search` dalla data dell'ultimo giro | ≤ 6 ricerche |
| **Teams** | `adobe_teams_search` dalla stessa data | ≤ 4 ricerche |
| **WhatsApp** | Centralino, account `whatsapp-personale`, per **nome di persona** dei referenti che il quadro nomina | ≤ 6 nomi |
| **Trascrizioni** | Plaud (`list_files` per data, poi il parlato, non il riassunto), solo riunioni che hanno **un account come oggetto** | ≤ 3 |

Se una fonte non risponde si dichiara **cieca** nell'uscita, con il motivo («WhatsApp non
verificato, Centralino irraggiungibile»). Un giro con una fonte cieca non si dichiara completo.

**Ogni cosa trovata entra nello STESSO inventario**, come riga di `vive.md`:

`| V-AAAAMMGG-N | <account> | <voce> | <AAAA-MM-GG o vuoto> | <tipo> | <fonte> | <oggi> |`

- tipo: `deal` · `strategia` · `high-touch` · `presidio` · `idea` · `rinnovo` · `evento` ·
  `chiusa` (per chiudere una voce: nella colonna Voce si ripete il suo ID, es. `C:…` o `V-…`);
- **una voce entra solo se il thread è stato ricontrollato**: la mail aperta, non l'anteprima;
- la fonte porta l'identificativo (`thread <id>`, `Teams <data, chi>`, `WhatsApp <data, chi>`,
  `/Plaud/<file>`, `calendario <data>`);
- non si duplica ciò che un registro dice già: se un caso esiste, la novità va al registro con
  `/account-close`, e qui entra solo se cambia **quando** si agisce;
- un incontro in calendario su un account **senza cartella** entra lo stesso: è il caso che
  l'inventario dei file non vede.

Poi si rilancia `pnpm --silent quadro`, e il gate deve tornare.

## 3. Le correzioni — `regole.md`, non la memoria della sessione
Le classi sbagliate non si correggono a voce in chat: si scrivono in
`docs/Adobe/Radar/quadri/regole.md` (git-ignorato), così valgono anche domani.
- § **Classi**: `- <ID> = P1|high-touch|P2|passaggio|presidio|esclusa · <data> · <motivo>`
- § **High-touch**, § **Rinnovi con strategia**, § **Presidio**, § **App**
- § **Focus della manager**: `- <account> = High|Medium|Low|Null`, dal foglio della manager.
Ogni modifica a `regole.md` si **propone** all'utente prima di scriverla.

## 4. L'uscita
**Una testata corta**, poi le liste:
1. **Testata** — tre righe: quante voci, il gate, le fonti cieche; la forma delle prossime
   settimane (impegni e assenze); che cosa è cambiato dall'ultimo giro.
2. **Da fare** — i P1 per data d'azione, ognuno con il **comando successivo già scritto**
   (`/account-open <Account>`, `pnpm accounts --decidi …`, la bozza da preparare).
3. **High-touch / POD**, **P2**, **passaggi**, **presidio** — sintetizzati, non incollati.
4. **Chiuso da ieri** — ciò che è uscito, con il motivo.
5. **Escluse** — per motivo, con i nomi: è la lista che si corregge in dieci secondi.
6. **Fonti cieche** dichiarate.

Le righe si sintetizzano in chat, non si incollano a dieci campi. Il testo integrale sta in
`Radar/quadri/AAAAMMGG.md` se il giro si salva (`pnpm quadro --salva`, lo fa anche il giro
delle 07:30).

**`/quadro focus`** → `pnpm --silent quadro --focus`: una riga per account con il vocabolario
del foglio della manager (Focus High/Medium/Low/Null, Riassegnazione) e lo **scarto** con il
Focus dichiarato in `regole.md`. È la base del checkpoint; se ne nasce un deck, il deck è un
`.pptx` sul template Adobe (`/deck-pptx`), e ogni sua frase passa dal passo 5.

## 5. Prima che una frase esca
Se dal quadro nasce un testo per altri (una mail alla manager, una slide, un messaggio), ogni
frase che afferma un fatto va nella **tabella delle affermazioni**: frase · fonte · che cosa
dice la fonte alla lettera · grado (**letto** / **dedotto** / **riferito**). Un verbo più
forte del grado si riscrive come deduzione, come «dice X», o come domanda. Le quattro
trappole: metadati presi per fatti, campo vuoto preso per zero, «non nella mia casella» preso
per «non successo», perimetro allargato in sintesi.

## Che cosa non fa
Non scrive nei registri d'account (lo fa `/account-close`), non invia niente, non legge la
posta di un account a fondo (lo fa `/account-open`). Scrive soltanto, dopo averlo proposto,
in `Radar/quadri/` (`vive.md`, `regole.md`, `calendario.md`, il giro salvato).
