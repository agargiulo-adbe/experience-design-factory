#!/usr/bin/env python3
"""appunti — mette un testo negli appunti del Mac, formattato, pronto da incollare.

PERCHÉ ESISTE
Il 21 dic 2026 un messaggio Teams scritto in chat non si riusciva a copiare dal
terminale: la selezione non prende, e quando prende porta con sé gli a capo del
terminale e gli asterischi del markdown. Capitava spesso. La soluzione non è
riscrivere meglio il testo in chat, ma non farlo più passare dal terminale.

CHE COSA FA
Legge un markdown minimo e scrive negli appunti DUE versioni nello stesso momento:
· HTML: Teams, Outlook e Word lo incollano con grassetti ed elenchi veri;
· testo semplice, senza asterischi: per i campi che non accettano formattazione.
L'applicazione in cui si incolla sceglie da sé la versione che sa leggere.

SINTASSI DEL SORGENTE
    paragrafo                → paragrafo
    **grassetto**, *corsivo* → grassetto, corsivo
    - punto                  → elenco puntato
    1. punto                 → elenco numerato
    [testo](https://…)       → link
    riga vuota               → separa i paragrafi

USO
    python3 docs/Claude/appunti.py messaggio.md
    python3 docs/Claude/appunti.py - <<'EOF'
    testo…
    EOF
Poi Cmd+V nella chat di Teams. Per una mail si usa email.py, che apre la bozza.
"""
import html as H
import re
import subprocess
import sys


def _inline(t):
    t = H.escape(t, quote=False)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2">\1</a>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<!\*)\*([^*\n]+?)\*(?!\*)", r"<i>\1</i>", t)
    return t


def _piano(t):
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r"\1 (\2)", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"\1", t)
    return re.sub(r"(?<!\*)\*([^*\n]+?)\*(?!\*)", r"\1", t)


def componi(src):
    """Restituisce (html, testo). Le righe consecutive di un paragrafo si uniscono."""
    html, testo, para, lista = [], [], [], None

    def chiudi_para():
        if para:
            riga = " ".join(para)
            html.append(f"<p>{_inline(riga)}</p>")
            testo.append(_piano(riga))
            testo.append("")
            para.clear()

    def chiudi_lista():
        nonlocal lista
        if lista:
            html.append(f"</{lista}>")
            testo.append("")
            lista = None

    for r in src.splitlines():
        r = r.rstrip()
        m_num = re.match(r"^(\d+)\.\s+(.*)", r)
        m_pun = re.match(r"^[-•]\s+(.*)", r)
        if not r.strip():
            chiudi_para()
            chiudi_lista()
        elif m_num or m_pun:
            chiudi_para()
            tipo = "ol" if m_num else "ul"
            if lista != tipo:
                chiudi_lista()
                html.append(f"<{tipo}>")
                lista = tipo
            voce = m_num.group(2) if m_num else m_pun.group(1)
            html.append(f"<li>{_inline(voce)}</li>")
            testo.append((f"{m_num.group(1)}. " if m_num else "- ") + _piano(voce))
        else:
            chiudi_lista()
            para.append(r.strip())
    chiudi_para()
    chiudi_lista()
    corpo = "<meta charset='utf-8'><div>" + "\n".join(html) + "</div>"
    piano = re.sub(r"\n{3,}", "\n\n", "\n".join(testo)).strip() + "\n"
    return corpo, piano


# JXA: l'unico modo, senza dipendenze, di mettere negli appunti HTML e testo
# insieme. pbcopy scrive solo testo semplice e Teams incollerebbe gli asterischi.
_JXA = r"""
ObjC.import('AppKit');
function run(argv) {
  const pb = $.NSPasteboard.generalPasteboard;
  pb.clearContents;
  pb.setStringForType($(argv[0]), $.NSPasteboardTypeHTML);
  pb.setStringForType($(argv[1]), $.NSPasteboardTypeString);
  return 'ok';
}
"""


def negli_appunti(corpo, piano):
    r = subprocess.run(["osascript", "-l", "JavaScript", "-e", _JXA, corpo, piano],
                       capture_output=True, text=True)
    if r.returncode != 0 or "ok" not in r.stdout:
        sys.exit(f"appunti: non riuscito — {r.stderr.strip() or r.stdout.strip()}")


def rileggi():
    """Rilegge gli appunti: la prova che ci sono finiti, non l'eco di ciò che si è mandato."""
    t = subprocess.run(["pbpaste"], capture_output=True, text=True).stdout
    h = subprocess.run(["osascript", "-l", "JavaScript", "-e",
                        "ObjC.import('AppKit');"
                        "$.NSPasteboard.generalPasteboard.stringForType("
                        "$.NSPasteboardTypeHTML).js || ''"],
                       capture_output=True, text=True).stdout
    return t, h


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    src = sys.stdin.read() if sys.argv[1] == "-" else open(sys.argv[1], encoding="utf-8").read()
    corpo, piano = componi(src)
    negli_appunti(corpo, piano)
    t, h = rileggi()
    ok_t = t.strip() == piano.strip()
    ok_h = "<p>" in h or "<li>" in h
    print(f"appunti: testo {'✓' if ok_t else '✗'} · html {'✓' if ok_h else '✗'} · "
          f"{len(piano.split())} parole — Cmd+V dove serve")
    if not (ok_t and ok_h):
        sys.exit(1)
