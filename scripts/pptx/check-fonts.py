#!/usr/bin/env python3
"""
Il mio render del .pptx è fedele, o sto guardando un carattere sostituito?

PERCHÉ ESISTE
Il gate e gli screenshot del .pptx passano da LibreOffice. Se Adobe Clean non è
installato, LibreOffice sostituisce in silenzio e il PNG che guardo NON è quello
che vedrà la sala: dire «l'ho guardata» sarebbe falso. Questo controllo lo
accerta con una prova, non con un elenco di cartelle.

COME
Rende una slide per famiglia e legge, pagina per pagina, quale carattere il PDF
ha usato per quel testo (pymupdf, carattere di ogni span). Se non è quello
atteso, è stato sostituito. Il grassetto si chiede come lo chiede `compose.py`,
«Adobe Clean» con `bold=True`: un nome di famiglia «Adobe Clean Bold» esce
Regular anche quando il Bold c'è.

Fino al 22 dic 2026 confrontava i pixel con due riferimenti, un nome finto e
Helvetica. Si è rotto quando Adobe Clean è stato copiato nel profilo di
LibreOffice: questo LibreOffice non vede i font di sistema, e da lì ripiegava su
Adobe Clean anche per i due riferimenti. Tre righe identiche, tre falsi
«SOSTITUITO». Il nome incorporato non ha questo problema: è la prova stessa.

Uso:  pnpm pptx:fonts        /  python3 scripts/pptx/check-fonts.py
"""
import pathlib, re, shutil, subprocess, sys, tempfile
from pptx import Presentation
from pptx.util import Inches, Pt

FRASE = "Handgloves 123 — Adobe"
# (famiglia nel .pptx, grassetto) → nome PostScript atteso nel PDF
ATTESI = {
    ("Adobe Clean", False): "AdobeClean-Regular",
    ("Adobe Clean", True): "AdobeClean-Bold",
    ("Adobe Clean Display Black", False): "AdobeCleanDisplay-Black",
}


def prova(tmp):
    prs = Presentation()
    prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
    for fam, grassetto in ATTESI:
        s = prs.slides.add_slide(prs.slide_layouts[6])
        tb = s.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(12), Inches(1.0))
        r = tb.text_frame.paragraphs[0].add_run(); r.text = FRASE
        r.font.name, r.font.size, r.font.bold = fam, Pt(40), grassetto
    f = tmp / "prova.pptx"; prs.save(str(f))
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(tmp), str(f)],
                   check=True, capture_output=True)
    import pymupdf
    resi = []
    for pagina in pymupdf.open(str(tmp / "prova.pdf")):
        nomi = {re.sub(r"^[A-Z]{6}\+", "", sp["font"])
                for bl in pagina.get_text("dict")["blocks"] for li in bl.get("lines", [])
                for sp in li["spans"] if sp["text"].strip()}
        resi.append(sorted(nomi))
    return resi


def main():
    if not shutil.which("soffice"):
        sys.exit("soffice non trovato: senza LibreOffice non posso rendere né verificare.")
    with tempfile.TemporaryDirectory() as d:
        resi = prova(pathlib.Path(d))
        print("\nverifica di fedeltà del rendering .pptx (LibreOffice)")
        print("prova: il carattere usato nel PDF per ogni testo\n")
        mancanti = []
        for ((fam, grassetto), atteso), nomi in zip(ATTESI.items(), resi):
            ok = nomi == [atteso]
            print(f"  {'✓ disponibile ' if ok else '✗ SOSTITUITO  '} {fam}{' grassetto' if grassetto else ''}"
                  + ("" if ok else f" (nel PDF: {', '.join(nomi) or 'nessun carattere'})"))
            if not ok:
                mancanti.append(atteso)
        if mancanti:
            print(f"\n⚠️  {len(mancanti)} carattere/i sostituito/i: i PNG di `audit:pptx` sono\n"
                  f"    APPROSSIMAZIONI. Si può misurare, non si può dire «l'ho guardata».\n"
                  f"    Rimedio: Creative Cloud collegato e Adobe Clean attivo, poi le famiglie\n"
                  f"    COPIATE (non collegate) in ~/Library/Application Support/LibreOffice/4/user/fonts/;\n"
                  f"    i file stanno in CoreSync/plugins/livetype/ (nascosti) e in Adobe/.User Owned Fonts/.\n")
            sys.exit(1)
        print("\n✓ Adobe Clean è disponibile a LibreOffice: il render è fedele.\n")


if __name__ == "__main__":
    main()
