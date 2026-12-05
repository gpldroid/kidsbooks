#!/usr/bin/env python3
"""Build semantically structured, tagged A4 PDFs from ODF documents."""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
from odf.opendocument import OpenDocumentText
from odf.style import Style, MasterPage, PageLayout, PageLayoutProperties, ParagraphProperties, TextProperties, GraphicProperties
from odf.text import P, H
from odf.draw import Frame, Image
from odf.svg import Title as SvgTitle, Desc as SvgDesc
from odf.dc import Title as MetaTitle, Creator, Subject, Description, Language

ROOT = Path(__file__).resolve().parents[1]
PDF_DIR = ROOT / "public" / "books"

def add_text(parent, text, style=None):
    p = P(stylename=style) if style else P()
    p.addText(str(text))
    parent.addElement(p)
    return p

def add_heading(parent, text, level=1):
    h = H(outlinelevel=level)
    h.addText(str(text))
    parent.addElement(h)
    return h

def add_svg(doc, parent, image_path, title, description, width="18cm", height="25.45cm"):
    href = doc.addPicture(str(image_path))
    frame = Frame(name=title[:60], description=description, width=width, height=height, anchortype="paragraph")
    frame.addElement(SvgTitle(text=title))
    frame.addElement(SvgDesc(text=description))
    frame.addElement(Image(href=href, type="simple", show="embed", actuate="onLoad"))
    p = P()
    p.addElement(frame)
    parent.addElement(p)

def build_book(book):
    doc = OpenDocumentText()
    layout = PageLayout(name="A4Portrait")
    layout.addElement(PageLayoutProperties(pagewidth="21cm", pageheight="29.7cm",
        printorientation="portrait", marginleft="0.7cm", marginright="0.7cm",
        margintop="0.7cm", marginbottom="0.7cm"))
    doc.automaticstyles.addElement(layout)
    master = MasterPage(name="Standard", pagelayoutname=layout)
    doc.masterstyles.addElement(master)

    page_start = Style(name="PageStart", family="paragraph")
    page_start.addElement(ParagraphProperties(breakbefore="page"))
    doc.styles.addElement(page_start)
    centered = Style(name="Centered", family="paragraph")
    centered.addElement(ParagraphProperties(textalign="center", marginbottom="0.4cm"))
    centered.addElement(TextProperties(fontsize="14pt"))
    doc.styles.addElement(centered)
    title_style = Style(name="CoverTitle", family="paragraph")
    title_style.addElement(ParagraphProperties(textalign="center", margintop="1.2cm", marginbottom="0.6cm"))
    title_style.addElement(TextProperties(fontsize="25pt", fontweight="bold"))
    doc.styles.addElement(title_style)
    subtitle_style = Style(name="CoverSubtitle", family="paragraph")
    subtitle_style.addElement(ParagraphProperties(textalign="center", marginbottom="0.4cm"))
    subtitle_style.addElement(TextProperties(fontsize="14pt"))
    doc.styles.addElement(subtitle_style)

    doc.meta.addElement(MetaTitle(text=book["title"]))
    doc.meta.addElement(Creator(text="KidsBooks"))
    doc.meta.addElement(Subject(text="Original children's coloring book"))
    doc.meta.addElement(Description(text=book["welcome"]))
    doc.meta.addElement(Language(text="en-US" if book["language"] == "en" else "es-ES"))

    # Page 1: cover
    p = P(stylename="CoverTitle")
    p.addText(book["title"])
    doc.text.addElement(p)
    add_text(doc.text, "A Coloring Book · Ages 4–8" if book["language"] == "en" else "Libro para colorear · 4–8 años", "CoverSubtitle")
    add_svg(doc, doc.text, ROOT / "public" / book["coverImage"].lstrip("/"),
        book["title"] + " — cover illustration",
        "Cover artwork for " + book["title"] + ", a children's coloring book.")

    # Page 2: welcome and reading guidance
    doc.text.addElement(P(stylename="PageStart"))
    add_heading(doc.text, book["welcomeTitle"], 1)
    add_text(doc.text, book["welcome"])
    add_text(doc.text, "Choose your favorite colors and enjoy each picture." if book["language"] == "en" else "Elige tus colores favoritos y disfruta de cada dibujo.")

    # Pages 3–26: twelve illustrations and twelve intentionally blank reverse sides
    for index, scene in enumerate(book["scenes"], start=1):
        doc.text.addElement(P(stylename="PageStart"))
        add_svg(doc, doc.text, ROOT / "public" / scene["image"].lstrip("/"),
            scene["title"], scene["description"])
        # The next page break deliberately leaves this reverse side blank.
        doc.text.addElement(P(stylename="PageStart"))

    # Page 27: back page
    add_heading(doc.text, book["title"], 1)
    add_text(doc.text, book["back"])
    add_text(doc.text, "12 original coloring illustrations · A4 portrait · KidsBooks", "Centered")

    out_dir = Path(tempfile.mkdtemp(prefix="kidsbooks-odt-"))
    odt_path = out_dir / (book["slug"] + ".odt")
    doc.save(str(odt_path))
    env = os.environ.copy()
    locale = "en_US.UTF-8" if book["language"] == "en" else "es_ES.UTF-8"
    env["LANG"] = locale
    env["LC_ALL"] = locale
    subprocess.run(["libreoffice", "--headless", "--convert-to",
        'pdf:writer_pdf_Export:{"PDFUACompliance":{"type":"boolean","value":"true"},"UseTaggedPDF":{"type":"boolean","value":"true"}}',
        "--outdir", str(out_dir), str(odt_path)], check=True, capture_output=True, text=True, env=env)
    generated = out_dir / (book["slug"] + ".pdf")
    if not generated.exists():
        raise RuntimeError("LibreOffice did not create " + str(generated))
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    destination = PDF_DIR / (book["slug"] + ".pdf")
    shutil.copy2(generated, destination)
    info = subprocess.run(["pdfinfo", str(destination)], check=True, capture_output=True, text=True).stdout
    required = ["Tagged:          yes", "Pages:           27", "Page size:"]
    for marker in required:
        if marker not in info:
            raise RuntimeError(f"{destination.name} failed PDF accessibility/page checks: missing {marker!r}\n{info}")
    if "Title:           " not in info or book["title"] not in info:
        raise RuntimeError(f"{destination.name} is missing its document title metadata.")
    print(f"Generated tagged PDF/UA export: {destination.name} (27 A4 pages)")
    shutil.rmtree(out_dir, ignore_errors=True)

def main():
    manifest = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    for book in manifest:
        build_book(book)

if __name__ == "__main__":
    main()
