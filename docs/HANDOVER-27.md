# Handover — Parte 27 di 28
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

**Aperto** (backlog, Parte 2): ⚠️ **panel review mai lanciata** (P0), prima del check con la Head of
Service Operations e del check interno del 14 gen 2027. Poi: scene sulle slide dei momenti (oggi solo figure su carta); `audit:ritmo` 4/18
perché le scene sono sfondi CSS; riverificare a gennaio che cosa è in onda della campagna.
