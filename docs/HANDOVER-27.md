# Handover — Parte 27 di 29
> Torna all'indice: [HANDOVER.md](./HANDOVER.md) · [README.md](./README.md)

---

## 45. AXA Italia «Quando serve» (Storia, 3 dicembre 2026)

<!-- scritta da /handover il 2026-12-04 dai messaggi di commit: chi possiede l'experience la completi -->

**Che cos'è.** `apps/axa-quando-serve` (`/axa-quando-serve/`), una **Storia** per l'incontro del
**20 gennaio 2027** con la direzione Customer e le Service Operations di AXA Italia. Un anno di una
cliente già assicurata, dallo spot al sinistro chiuso passando dal contact center: per ogni momento
il lato della cliente e il lato «In AXA, nello stesso momento», con il prodotto Adobe. Generata con
`pnpm new:experience` il 3 dic; seed `0047` in **draft** e **fuori dallo showcase** (accenderla la
rende pubblica: decisione umana). Card nell'hub, voce in `experiences.ts` dello showcase, `deploy.yml`.

**Design system letto da axa.it**: blu `#00008f`, il rosso del segno, **Source Sans 3** vero,
Source Serif 4 al posto di Publico; marchio SVG ufficiale nel co-brand.

**Due stesure nello stesso giorno.**
- `3a68ada1`: sette momenti su una **ruota** (`Ruota.astro`, fonte unica `data/momenti.ts`); nella
  versione grande il riquadro è orizzontale perché le etichette laterali sbordavano (check `c`).
- `c3a36298`: la prima stesura era sette slide uguali, senza desiderio né rischio, e un sinistro
  senza legame di causa. Ora la storia ha una spina, la campagna TV del cliente (citata, **mai
  proiettata**), in tre atti: **la promessa**, **la prova**, **la promessa mantenuta**. Il finale fa
  scegliere fra **cinque porte**: che cosa interessa alla direzione è ciò che l'incontro deve
  scoprire. Pagine: `apertura`, `promessa`, `prova`, `mantenuta`, `porte`, `elena` (la persona),
  `dossier`, `admin`. Una composizione per momento (chat, varianti, scheda, due corsie, telefono con
  l'offerta trattenuta, catena della misura).

**Motore toccato (verificare gli altri deck se si riusa):**
- `DossierPage` accetta tre token facoltativi (`--dw-em`, `--dw-em-style`, `--dw-stat-min`) con
  default invariato: gli altri dossier non cambiano;
- `deck-audit`: `.ex-frase` è testo in linea, non un blocco; i check `a` e `g` la misuravano come
  prosa a sé (falso positivo su ogni slide che la usa);
- `T` locale con lega + coda: le famiglie `S` e `F` di `audit:wrap` si risolvono per tutte le stringhe.

**Gate al 3 dic sera**: `audit:deck` 0 fallimenti oltre al SOFT `i`; `audit:wrap`, `audit:ink`,
`copy-audit` puliti; `audit:dossier` 0 rilievi su 5 viewport (prima stesura); `audit:ritmo` 30 SOFT
(figure in HTML, non svg/img).

### 45.1 Il dossier gated
Seed `0048` git-ignorato in `docs/AXA/` (generato da `dossier_build.py` + `dossier_ideas.py`, stesse
cartelle), applicato con `supabase db query --remote --yes -f`; `0047` (riga `experiences`) applicato
il 3 dic. Fondo chiaro (bianco + blu AXA), il primo dossier non scuro: motivato nel `DocLayout`.
Quattordici sezioni; **«Le idee da portare»** (sei, poi sette dall'11 dic) mancava nella prima
versione ed è stata aggiunta la sera del 3. `audit:dossier` 0 rilievi su 5 viewport, anche online.

### 45.2 La scelta di racconto, e perché
Chi deve uscire convinta è la direzione Customer e Comunicazione; che cosa le interessi non si sa.
Per questo il finale **fa scegliere** fra cinque porte, e la porta scelta diventa il tema di mezza
giornata di lavoro. La storia **non dice** che manca la personalizzazione (sul sito c'è Medallia),
né che l'AI nel contact center è nuova (è premiata), né che Marketing Cloud va sostituito.

### 45.3 Lezioni di metodo del 3 dic
- Una storia vuole un **desiderio** e una **prova**: la prima stesura (sette passi uguali) era una
  sequenza. Mai due slide di contenuto dello stesso tipo di fila, e `audit:ritmo` si lancia.
- `lega` + `coda` nel `T` locale (`src/utils/`): le famiglie `S` e `F` di `audit:wrap` si chiudono
  una volta sola. La coda ragiona per **gruppi fra spazi normali**, come l'audit.

### 45.4 L'11 dic: le integrazioni del SC, le scene, il movimento (`e7f30ee6`, `1a1e8ee9`)
- Il SC ha mandato i punti 7 e 8 del dossier rivisti (file in `docs/AXA/fonti/`, git-ignorato):
  tre fili (AEM, Coworker, experience modernization), «Il filo» per idea e atto, cautele. Verificate
  su Experience League: GenStudio↔Journey Optimizer **solo email** e a disponibilità limitata;
  l'agente di modernizzazione copia solo l'**output** di ricerca, moduli e personalizzazione lato
  server; Coworker Chat disponibile e compatibile con CJA, RT-CDP, AJO, MCA.
- **Integrato** nel dossier quasi tutto (idea 7 «Il sito che regge la storia» solo dopo la chiamata
  con l'architettura IT). **Non preso**: la denuncia che «non si perde grazie a AEM Forms» (toglie
  la prova e presuppone un cambio non verificato del modulo dell'app); il volano «sentire, generare,
  attivare, imparare» nelle slide (un quarto schema); AEM nelle slide (il sito è su Liferay).
- Nell'experience: 8:14 col segno «Il contact center che avete» al posto della tessera Adobe;
  Coworker nella catena della misura e sotto la porta della misura.
- **Sette scene Firefly** in `backdrops.manifest.ts` → `src/assets/generated/bg/` (C2PA in
  `provenance.json`, tre rigenerate: cupola non milanese, glifi sul cruscotto, TV accesa). Classe
  `.ax-scena` (scrim notte da sinistra, `data-specchio`, `data-lato="c"`); `.ax-carta-scena` su Elena.
- **Movimento**: la ruota si disegna (`pathLength="1"`, il tratteggio in frazioni d'arco), l'arco
  di ritorno per ultimo; respiro delle scene, segno rosso, chat, varianti, scheda, avvisi, catena,
  porte. Tutto agganciato a `[data-slide]:not([aria-hidden])`: base = stato finale.
- ⚠️ Gli `import` delle immagini vanno **in testa** al frontmatter: dopo il codice, Astro li sposta
  male e la build dà «Unterminated string literal» su una riga a caso.

### 45.5 L'11 dic sera: la critica della slide 01, e il passo che non c'era (`ba168921`)
- **Critica Impeccable** su m-01 «Una sera, dopo lo spot» (due valutazioni isolate: design + misure).
  Voto 18/28: il titolo ripeteva la chat, «trova AXA» non si vedeva (le barre grigie sembravano un
  caricamento), la figura mostrava solo Elena e mai il lato AXA, otto livelli tipografici a sinistra.
- ⚠️ **Il passo AXA non esisteva**: `deck.ts` scrive solo lo stato (`data-substep-active` sul passo,
  `data-substep-index` sulla slide) e **ogni pelle decide come si vede** (lo fa MIM, l'AXA no).
  Ora in `global.css`, blocco «Il passo AXA», dentro `prefers-reduced-motion: no-preference`
  (col movimento ridotto il motore non apre passi). `→` salta i passi per design: si aprono con
  `↓`, spazio o clic a destra.
- m-01: titolo «Chiede a un assistente AI. Nella risposta c'è AXA»; h3 «AXA vede in quali risposte
  dell'AI compare, e scrive i contenuti per esserci dove manca»; lista numerata; pannello
  `.ax-bv.ax-dopo` con tre domande e lo stato («AXA c'è» / «Manca: da scrivere»), coperto dalla nota
  «Esempio costruito per la storia». Il fumetto della domanda da 24 a 23,2 px, come la risposta
  (era anche la soglia del check `a`, che misura «prosa» dai 24 px).
- `Lati` (cinque slide): numero del momento come testo, etichette di lato più leggere, pillola senza
  bordo con la funzione del prodotto in quattro parole (`funzione` in `momenti.ts`). ⚠️ Righe nuove
  rivolte al cliente: rileggerle prima della sala.
- Verificato a 1920×1080 e 1366×768 (la prima versione del pannello sbordava a 1366).
- Stato d'account (riservato, in `docs/AXA/ACCOUNT.md`): preview mandata ad AD e SC l'11 dic; c'è un
  invito dell'AD del 9 dic per il check della storia con la Head of Service Operations.

### 45.6 Il 12 dic: la pagina del telefono, lo stitching, /umanizza e la coerenza del racconto (`b0c7d86b` → `0f22e229`)
- **03 racconta lo stitching** (`b0c7d86b`): anonima dopo l'annuncio → login nell'area clienti → un profilo solo, sopra la scheda dell'agente. Tolto «Assistente AI» dai canali: AXA non vede le domande fatte a un'AI esterna. Verificato su Experience League (Identity Service, linking logic).
- **`/breve/`, la pagina del telefono** (`6369ec32`, `6875c05d`, `9dc75836`): come Intesa, un telefono non apre il deck (`RinvioTelefono`) ma una storia da sfogliare. Le figure sono **HTML scritte per il telefono**, non miniature (a 9px non si leggevano): memoria `telefono-figure-native`. Copertina nuova (forno acceso con la torta di Marta, Firefly seme 3822). Misurata a 320-430 × 640-664.
- **`/umanizza` giro 0** (`e198ed37`): tredici stringhe, deck e breve sulla stessa fonte. SOFT 2 → 0, telai 1 → 0.
- **Coerenza E2E chiesta dall'owner** (`a7222a83`, `7d08fe94`): ⚠️ «segue per un anno» con sette momenti in sei settimane, e un corso di cucina mai introdotto. Ora un anno vero (nov spot → sabato in agenzia → **febbraio, sabato 9:10, tamponamento** sulla strada del corso → marzo sinistro chiuso → nov campagna dopo); il corso sta nella slide di Elena; **sinistro, non guasto** (il guasto non ha denuncia né liquidazione); «la denuncia si perde» rimessa com'era, perché è il difetto delle recensioni di My AXA; il 05 è del **contact center del cliente**, senza prodotto Adobe (`prodotto?`/`funzione?` facoltativi in `momenti.ts`); l'offerta trattenuta è l'aumento del piano; la misura su due livelli (campagna in aggregato, percorso di Elena). Le decisioni stanno nel commento di testa di `momenti.ts`.
- **Il carro attrezzi non parte in un minuto** (`7d08fe94`): alle 9:15 «fra mezz'ora», arrivato alle 9:45. Titolo «Cinque minuti dall'urto al carro attrezzi in arrivo».
- **Sfondo specchiato tagliato a sinistra**: `.ax-scena[data-specchio]::before` ereditava `transform-origin: 60% 50%`; ora `50% 50%`.
- **R13** (`0f22e229`): «Chi ha milioni di clienti, con Adobe parla a ciascuno».
- **Dossier** riallineato (`docs/AXA/dossier_*.py`, git-ignorati) e **applicato su Supabase il 12 dic**, verificato in sola lettura; share token invariato. Registro del giro: `docs/AXA/UMANIZZA-2026-12-11.md`.

### 45.7 Il 23 dic: il dietro le quinte, e il panel in due giri (`c9666dd4`)
- **Decisioni dell'owner** (23 dic): il «dietro le quinte» chiesto nella revisione interna entra **a richiesta** su ogni momento più **una scena** sul 02; AEM Assets e Workfront sì, AEM Sites no; incontro dimensionato su **45 minuti** (un'ora chiesta). Lo script, che doveva arrivare dal SC il 7-8 gen, l'abbiamo scritto noi: il SC lo valida al rientro.
- **`Quinte.astro`** + campo `quinte` in `momenti.ts` (fonte unica): quattro fili sempre uguali (dato, pubblico, contenuto, canale; `Figura.astro`), cautela (`quinteNota`) e fonti con link (`fonti`). Aprendo, la figura del momento si nasconde e il dettaglio ne prende il posto; sotto i 900 px d'altezza cadono i disegni (con i disegni sfondava a 1440 e 1280, `exp`). Il bottone sta in testa alla colonna: in fondo lo copriva lo zoom del deck a 1280×800.
- **`slide-quinte-02`**: piano in Workfront Planning → originale dell'agenzia creativa in AEM Assets → declinazioni con **Firefly Creative Production for Enterprise** (il «Firefly Content Production» chiesto in revisione) → variante con punteggio di marchio in GenStudio → pubblico da Real-Time CDP verso Meta → pubblicazione e Insights. Sei stazioni a passi, fonti in coda.
- **Verificato e da non dire** (commento di testa di `momenti.ts`): GenStudio non sceglie il pubblico con le audience di RT-CDP; niente «suppression»; Marketing Cloud resta e riceve gli elenchi; AEM Assets non è incluso in GenStudio.
- **Panel, due giri** (personas derivate per seggio, senza nome): credibilità 3,0 → 4,0, rischio 2,4 → 3,2, azionabilità 2,2 → 3,4, nessuna affermazione smentita al secondo giro. Correzioni: **Caring Angel** (axa.it/caring-angel: tasto «Ho un'emergenza», soccorso, CAI, Black Box, tracking) era presentato come nuovo; ora il pezzo nuovo è la denuncia lasciata a metà da chi non ha la Black Box. Atto III chiuso sulla **soddisfazione** e il piano che cresce dopo, in consulenza; consenso e adeguatezza dichiarati; porte col nome del risultato; proposta in quattro blocchi; fonti con link (18). Verdetti e personas: `docs/AXA/PANEL-*` (git-ignorati).
- **Motore**: `HowItWorks` accetta `labelEn` (senza, markup invariato; verificato su `intesa-innesto`). **`audit:ink`** misura da chiuso e poi il solo dettaglio da aperto: un blocco che sostituisce la figura la nascondeva al gate.
- **Gate**: `audit:deck` 0 HARD (19 `i` + 10 `a` SOFT, slide dense), `audit:wrap`, `audit:ink` (398 blocchi), `copy-audit` (451 stringhe) e `audit:fonti` (helpx dà 403 ai client automatici: letto a mano) puliti.
- **Panel review** · 23 dic 2026 · giro 2 di 2 · ⚠️ DERIVED PERSONAS (seggi senza nome: nessuna approvazione POCL) · medie del giro 2: credibilità 4,0 · rilevanza 3,4 · chiarezza 4,0 · rischio 3,2 · azionabilità 3,4. Sopravvissuti come punti aperti: referenza assicurativa, costo della mezza giornata, indicatori sotto le porte, mappa «si appoggia / si aggiunge», `slide-adobe` (tenuta dall'owner).
- **Dossier**: seed `0048` rigenerato con «Che cosa obietterà la stanza» e applicato il 23 dic sera (`supabase db query --remote --yes -f`, verificato in sola lettura: 15 sezioni, token invariato). Resta la validazione del SC, a cui è pronta una bozza Teams.

**Aperto** (backlog, Parte 2): panel fatto il 23 dic (due giri), restano i punti aperti del verdetto. Poi: chiedere al SC **su quale strumento l'agente vede in agenzia il profilo RTCDP** (il 03 lo dà per fatto); scene sulle slide dei momenti (oggi solo figure su carta); `audit:ritmo` 4/18
perché le scene sono sfondi CSS; riverificare a gennaio che cosa è in onda della campagna.
