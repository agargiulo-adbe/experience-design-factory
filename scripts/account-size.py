#!/usr/bin/env python3
"""Contratto di leggibilità dei registri d'account (20 dic 2026).

Una nuova sessione deve poter leggere ogni file di un account con **una sola Read,
per intero**. Il contratto è lo stesso che `/handover` impone agli HANDOVER:

  MAX_RIGHE = 1500    (Read ne legge al massimo 2000 per chiamata: margine)
  MAX_BYTE  = 49152   (48 KB)
  MAX_RIGA  = 1800    (caratteri sulla riga più lunga: Read tronca oltre i 2000)

Misura, per ogni account sotto `docs/` (o solo quelli passati come argomento):
`ACCOUNT.md`, `CASO-*.md`, `LOG-*.md`; e i file del Radar che i comandi account
leggono: tutti i `Adobe/Radar/Registro_*.md` (segnali, aperture mensili, archivio, storia) e `eventi.md`.

Uso:
  python3 scripts/account-size.py            # tutti gli account + Radar
  python3 scripts/account-size.py <Account>  # un account (più il Radar)
  python3 scripts/account-size.py --solo-fuori

Esce con 1 se almeno un file è fuori contratto. Non modifica niente: come si
divide un file lo dice `/account-close`, passo 4.
"""
from __future__ import annotations

import sys
from pathlib import Path

MAX_RIGHE, MAX_BYTE, MAX_RIGA = 1500, 49152, 1800
DOCS = Path(__file__).resolve().parent.parent / "docs"
DEPOSITI = {"Adobe Material", "Factory", "Claude", "superpowers"}
# I file del Radar si cercano in main(): tutti i `Registro_*.md` più `eventi.md`.


def misura(p: Path) -> tuple[int, int, int]:
    testo = p.read_text(encoding="utf-8")
    righe = testo.split("\n")
    return testo.count("\n"), len(testo.encode("utf-8")), max((len(r) for r in righe), default=0)


def main(argv: list[str]) -> int:
    solo_fuori = "--solo-fuori" in argv
    nomi = [a for a in argv if not a.startswith("--")]
    conti = nomi or sorted(d.name for d in DOCS.iterdir()
                           if d.is_dir() and d.name not in DEPOSITI and (d / "ACCOUNT.md").exists())
    file: list[Path] = []
    for c in conti:
        d = DOCS / c
        if not (d / "ACCOUNT.md").exists():
            print(f"? {c}: nessun ACCOUNT.md")
            continue
        file += [d / "ACCOUNT.md"] + sorted(d.glob("CASO-*.md")) + sorted(d.glob("LOG-*.md"))
    radar = DOCS / "Adobe/Radar"
    # Registro dei segnali, aperture mensili, archivio e storia: tutti i `Registro_*.md`.
    file += sorted(radar.glob("Registro_*.md")) + [radar / "eventi.md"]

    fuori = 0
    for p in file:
        l, b, c = misura(p)
        motivi = [m for m, ko in (("righe", l > MAX_RIGHE), ("KB", b > MAX_BYTE), ("riga lunga", c > MAX_RIGA)) if ko]
        fuori += bool(motivi)
        if solo_fuori and not motivi:
            continue
        segno = "✗" if motivi else "✓"
        nota = f"  ← {', '.join(motivi)}" if motivi else ""
        print(f"{segno} {str(p.relative_to(DOCS)):58} {l:5} righe {b / 1024:6.1f} KB  riga max {c:5}{nota}")
    print(f"\n{fuori} file fuori contratto su {len(file)} (soglie: {MAX_RIGHE} righe, {MAX_BYTE // 1024} KB, {MAX_RIGA} caratteri per riga)")
    return 1 if fuori else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
