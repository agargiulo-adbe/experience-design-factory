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

**Aperto** (backlog, Parte 2): ⚠️ **panel review mai lanciata** (P0); seed `0047` da applicare a mano
(da verificare); il resto lo scrive chi ha fatto l'experience.
