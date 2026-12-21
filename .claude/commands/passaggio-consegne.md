---
description: "Prepara il passaggio di consegne di un account (o di un caso) da una persona a un'altra: ricerca chiusa su tutte le fonti, inventario senza voci perse, deck interno sul template Adobe, bozza di invio. Uso: /passaggio-consegne <Account> [a <Nome>] [--caso <nome>] [--lingua it|en]"
argument-hint: "<Account> [a <Nome>] [--caso <nome>] [--lingua it|en]"
---

# /passaggio-consegne — chi riceve l'account non deve richiamarti

Un passaggio di consegne riesce quando chi riceve l'account entra nella prima riunione
senza doverti telefonare. Fallisce in due modi, e tutti e due si vedono solo dopo: una
**voce persa** (un caso, una promessa, un'opportunità che nessuno nomina più) e un
**fatto senza fonte** (un numero detto a memoria che il cliente smentisce). Questo comando
esiste per evitarli tutti e due.

ARGOMENTO: $ARGUMENTS

Le regole di mestiere (fonti, riservatezza, WhatsApp, gerarchia) stanno in
**`docs/CLAUDE.md`**; le regole del .pptx stanno nel paragrafo «In che forma si consegna»
del `CLAUDE.md` di root e in **`/deck-pptx`**. Qui c'è solo ciò che è proprio del
passaggio.

## 0. Che cosa passa, a chi, in che lingua
- **Il perimetro è il cliente intero, non il proprio ruolo.** Chi passa l'account consegna
  tutto quello che si sa e che si può raccogliere sul cliente: ogni linea di prodotto, ogni
  gara, il contratto anche quando è di un'altra business unit, le persone, la storia, il
  materiale del team. Un passaggio ristretto alla propria parte («la parte dati») lascia a chi
  riceve il lavoro di ricostruire il resto da solo, cioè proprio la telefonata che questo
  comando esiste per evitare.
- **Account**: la cartella `docs/<Account>/` (stesse tolleranze di `/account-open`). Con
  `--caso`, passa un caso solo, e il deck si riduce alle sezioni di quel caso.
- **A chi**: dall'argomento; altrimenti dal Radar (`Patch_FY*.md`) o dal registro. Se non si
  sa, **si chiede**: un passaggio senza destinatario è un archivio.
- **Che cosa sa già chi riceve**: viene da un altro ruolo sullo stesso account, o non l'ha
  mai visto? Cambia quanto spazio dare alla storia.
- **Lingua**: quella di chi riceve; `--lingua` la impone. Su un template Adobe destinato a
  colleghi di altri paesi, inglese.
- **Entro quando**: la data della prima riunione che chi riceve farà da solo.

## 1. Leggi quello che c'è, prima di cercare
1. Il registro per intero: `ACCOUNT.md`, ogni `CASO-*.md`, i `LOG-*.md` degli ultimi tre
   mesi. Annota la data di `aggiornato`: da lì parte la ricerca.
2. Il Radar: anagrafica, panorama, patch, Goal Sheet. Le **tabelle** valgono come numeri di
   sistema con la loro data.
3. La cache Labrador dell'account; **una** chiamata nuova se è più vecchia di 7 giorni
   (renewal brief se c'è un rinnovo entro 180 giorni, altrimenti la chat).
4. La cartella dell'account: contratti, analisi, deck consegnati, panel.
5. **I passaggi già fatti**, come modello di profondità:
   `ls docs/*/output/*Handover*.pdf docs/*/output/*Passaggio*.pdf`. Se ce n'è uno, leggi
   il suo builder: è la misura di quanto deve essere preciso questo.

## 2. La ricerca: chiusa, in parallelo, su tutte le fonti
Scrivi prima un `CONTEXT.md` condiviso in
`docs/<Account>/05-fonti/AAAAMMGG_ricerca_passaggio/`: identificativi dell'account, chi
passa a chi, **ciò che è già stabilito** (dal registro, per non ricercarlo) e come si usano
le fonti. Poi lancia **sub-agent di sola lettura**, uno per area, ciascuno con un file di
note suo nella stessa cartella. Le aree tipiche sono quattro, e si adattano all'account:

| Area | Che cosa cerca |
| --- | --- |
| A · contratti e commerciale | ordini, clausole, scadenze, rinnovi, sconti concessi, opportunità con il DR, chi ha deciso che cosa |
| B · prodotto e dato | come usano ciò che hanno, che cosa non funziona, analisi fatte, casi di supporto aperti |
| C · AI e programmi | pod, programmi high-touch, crediti, promesse fatte in quelle sedi |
| D · persone e operazioni | chi è chi da entrambe le parti (titoli dalle firme), cadenze, governance, eventi |
| E · cartella di team e storia | ogni file della cartella Teams/SharePoint dell'account, letto e datato; le gare passate, anche perse |

Su un account in prevendita, senza installato, le aree diventano **una per caso aperto**.

**Fonti, tutte e sei.** La cartella di team si trova per elenco (`ls ~/Library/CloudStorage/OneDrive-Adobe/ | grep -i <cliente>`), non per un nome supposto: il prefisso cambia da account ad account. Posta e Teams (`centralino-adobe`; se
`adobe_teams_get_conversation` fallisce, si legge ogni messaggio con `adobe_mail_get_message`
sul suo id) · trascrizioni Plaud (MCP e cartella locale `~/Dropbox/Plaud`: si leggono solo
quelle in cui l'account è l'**oggetto**, nel parlato e non nel riassunto, con gli orari in
UTC) · la cartella di team in OneDrive · Fluffy (Slack, SharePoint, ticket) · il CRM via
Labrador o D365 · **WhatsApp**, che si legge dalla sessione principale cercando per nome di
persona. Una fonte che non risponde si dichiara **cieca**, accanto all'esito.

**Regole per chi cerca:** ogni fatto con data e identificativo (thread, chat, file, caso,
DR). Fatti, dichiarazioni del cliente, dichiarazioni dei colleghi e **nostre letture**
stanno in quattro liste separate. Niente virgolettati dalle trascrizioni. Dove due fonti
non tornano, si riporta il conflitto. «Non trovato» vuol dire «non confermato».

## 3. L'inventario chiuso — il gate del passaggio
Prima di comporre, una tabella in
`docs/<Account>/05-fonti/AAAAMMGG_ricerca_passaggio/INVENTARIO.md`, una riga per voce:

- ogni **caso** del registro, aperto o chiuso negli ultimi sei mesi;
- ogni **opportunità** aperta in CRM, con DR, valore, fase e chiusura;
- ogni **promessa** fatta al cliente, da chiunque in Adobe, con lo stato: mantenuta, aperta,
  dimenticata;
- ogni **scadenza** dei prossimi dodici mesi: contratti, rinnovi, gare, eventi;
- ogni **rischio** dichiarato e ogni salute in rosso;
- ogni **documento** consegnato al cliente.

Colonne: `voce · fonte · data · dove va nel deck | esclusa: motivo`. **Il conto deve
tornare:** voci in ingresso = voci nel deck + voci escluse con motivo. Se non torna, il deck
non si compone. È la regola che impedisce il guasto più comune: una voce che entra nel
ragionamento ed esce senza che nessuno l'abbia decisa.

## 4. La struttura del deck
È la sequenza dei passaggi riusciti. Le sezioni senza contenuto si tolgono; quelle in
**grassetto** non si tolgono mai.

1. **Copertina** — «<Account>: passaggio di consegne», da chi a chi, data, «solo interno».
2. **L'account in quattro numeri** (`numeri`): ARR, dimensione, persone, la scadenza che conta.
3. **Tre cose da sapere prima della prima riunione** (`colonne`, tre): che cosa regge, dove la
   fiducia è sottile, dov'è l'apertura. Se chi riceve legge una slide, è questa.
4. La storia (`linea_del_tempo`): come si è arrivati qui, in cinque tappe.
5. Che cosa hanno (`tabella`): riga per riga dal footprint, con fine contratto.
6. Le clausole che usciranno in riunione.
7. Un divisore per ogni caso, poi per ciascuno: lo stato, che cosa non funziona (`tabella`
   problema · da quando · stato · chi), il calendario (`linea_del_tempo`), che cosa serve per
   vincere.
8. **Che cosa abbiamo promesso** (`tabella` promessa · chi · mantenuta?).
9. **Ogni opportunità aperta, con il DR.**
10. Che cosa deciderà il prossimo rinnovo (le porte, con la data).
11. **Chi è chi, dalla loro parte** e **dalla nostra** — titoli dalle firme delle mail; per
    ognuno, che cosa sapere.
12. **Le cose che evitano una brutta riunione**: come lavorano, il loro vocabolario, i
    conflitti aperti **nelle nostre** risposte.
13. **Che cosa ancora non sappiamo** — punto aperto · che cosa sappiamo · chi può chiuderlo.
    In fondo: dove si è cercato e quando.
14. **I prossimi trenta giorni** (`colonne`: questa settimana · entro <data> · il mese dopo).
15. **Dove sta tutto** — registro, contratti, cartella di team, i thread per nome.

Ogni slide porta la riga delle fonti; **le note del relatore portano le fonti complete**,
i numeri esatti e le nostre letture. Le opinioni stanno nelle note, marcate come tali.

## 5. Comporre, rendere, guardare
- Builder in `docs/<Account>/build/build_passaggio_AAAAMMGG.py`, con il motore
  `scripts/pptx/compose.py` sul template Adobe (copia vuota del template nella cartella
  `build/`); il builder è **contenuto puro** e nella docstring dice perché esiste, per chi, e
  le fonti.
- Il giro di **`/deck-pptx`**: catalogo dei layout, mappa slide → layout, `audit:pptx` a
  0 HARD, PDF reso e **guardato pagina per pagina**. Se una slide non entra, si taglia la
  copia o si cambia layout: mai il tipo più piccolo.
- **La prova di chi riceve.** Un sub-agent fresco riceve solo il PDF e un ruolo: «sei
  <chi riceve>, domani incontri il cliente da solo. Che cosa chiederesti a chi ti ha passato
  l'account?». Ogni domanda che il deck non chiude diventa una riga nella slide «Che cosa
  ancora non sappiamo», o una correzione. Un giro solo.

## 5bis. La tabella delle affermazioni — nessuna frase esce senza
Prima di consegnare il deck e **prima di creare la bozza della mail**, ogni frase che afferma un
fatto finisce in una tabella: `frase · fonte · che cosa dice la fonte, alla lettera · grado`.
Il grado è uno di tre:

- **letto** — la fonte lo dice così: la frase può affermarlo;
- **dedotto** — la fonte dice altro, e il fatto è una nostra conclusione: la frase lo dice come
  deduzione («risulta», «secondo le proprietà del file», «probabilmente»), o diventa una domanda;
- **riferito** — lo dice una persona o un agente: la frase nomina chi lo dice.

**Una frase con un verbo più forte del suo grado si riscrive.** Le trappole già pagate, tutte
del 21 dic 2026:
- **i metadati non sono i fatti**: «creatore del file» non è «ha scritto il deck»; un nome di
  computer nel nome del file non è l'autore;
- **un campo vuoto non è uno zero**: «Labrador non restituisce l'importo» non è «in CRM non c'è
  l'importo»;
- **«non nella mia casella» non è «non è successo»**;
- **«ci hanno invitato a una gara» non è «abbiamo risposto»**;
- **un perimetro non si allarga in sintesi**: un conflitto sulle opportunità dell'HQ non è un
  conflitto su tutto il cliente;
- **ciò che riporta un sub-agente è un'ipotesi**: ogni sua affermazione che finisce in un testo
  in uscita si riverifica alla fonte, non si ricopia.

La tabella si controlla due volte: da chi scrive, riga per riga, e da un **sub-agent fresco** che
riceve solo il testo e le fonti, con un compito solo: segnalare ogni frase che la fonte non
regge. La prova di chi riceve (passo 5) controlla la struttura; questa controlla le
affermazioni, e sono due cose diverse.

## 6. Consegnare
- Il deck si chiama `AAAAMMGG_<Account>_Passaggio_consegne_INTERNO.pptx` (+ PDF) e va in
  `docs/<Account>/output/` **e** nella cartella di team su SharePoint dell'account.
- **Si mostra alla persona prima di mandarlo.** L'invio a chi riceve è una **bozza** Outlook
  (`docs/Claude/email.py --bozza`), con il link alla cartella e la proposta di una call di
  passaggio: l'invio è un gesto umano.
- Il registro: in chiusura (`/account-close`) si aggiunge il caso «Passaggio a <Nome>», con
  palla a chi riceve dalla data della call, e una riga di log con il percorso del deck.
- Le note di ricerca restano nella cartella `05-fonti/`: si danno a chi le chiede.

## Che cosa non fare
- **Non** comporre prima che l'inventario torni.
- **Non** scrivere un fatto senza data: in un passaggio, un fatto vecchio presentato come
  attuale è il modo più rapido di far sbagliare chi riceve.
- **Non** copiare in un file tracciato niente di questo lavoro: nomi, numeri e opinioni
  restano sotto `docs/<Account>/`, che è ignorato da git.
- **Non** confondere questo comando con `/handover`, che aggiorna la documentazione della
  Factory.
