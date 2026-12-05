#!/usr/bin/env python3
"""Build semantically structured, tagged A4 PDFs from ODF documents."""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
import pikepdf
from odf.opendocument import OpenDocumentText
from odf.style import Style, MasterPage, PageLayout, PageLayoutProperties, ParagraphProperties, TextProperties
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

def add_svg(doc, parent, image_path, title, description, width="17cm", height="24cm"):
    href = doc.addPicture(str(image_path))
    frame = Frame(name=title[:60], width=width, height=height, anchortype="paragraph")
    frame.addElement(SvgTitle(text=title))
    frame.addElement(SvgDesc(text=description))
    frame.addElement(Image(href=href, type="simple", show="embed", actuate="onLoad"))
    p = P()
    p.addElement(frame)
    parent.addElement(p)

def apply_figure_alternatives(pdf_path, descriptions):
    """Write ODF figure descriptions into PDF structure elements as /Alt."""
    with pikepdf.open(pdf_path, allow_overwriting_input=True) as pdf:
        struct_root = pdf.Root.get("/StructTreeRoot")
        if struct_root is None:
            raise RuntimeError(f"{pdf_path.name}: missing PDF structure tree")

        found = 0
        def visit(node):
            nonlocal found
            if isinstance(node, pikepdf.Array):
                for child in node:
                    visit(child)
                return
            if not isinstance(node, pikepdf.Dictionary):
                return
            if node.get("/S") == pikepdf.Name("/Figure"):
                if found >= len(descriptions):
                    raise RuntimeError(f"{pdf_path.name}: more Figure tags than supplied descriptions")
                node["/Alt"] = pikepdf.String(descriptions[found])
                found += 1
            kids = node.get("/K")
            if kids is not None:
                visit(kids)

        visit(struct_root.get("/K"))
        if found != len(descriptions):
            raise RuntimeError(
                f"{pdf_path.name}: expected {len(descriptions)} Figure tags, found {found}"
            )
        pdf.save(pdf_path)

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
    age_label = str(book.get("age", "4–8")).replace(" años", "")
    subtitle = ("A Coloring Book · Ages " if book["language"] == "en" else "Libro para colorear · ") + age_label + ("" if book["language"] == "en" else " años")
    add_text(doc.text, subtitle, "CoverSubtitle")
    cover_description = "Cover artwork for " + book["title"] + ", a children's coloring book."
    add_svg(doc, doc.text, ROOT / "public" / book["coverImage"].lstrip("/"),
        book["title"] + " — cover illustration", cover_description,
        width="15.5cm", height="21.7cm")

    # Page 2: welcome and reading guidance
    doc.text.addElement(P(stylename="PageStart"))
    add_heading(doc.text, book["welcomeTitle"], 1)
    add_text(doc.text, book["welcome"])
    add_text(doc.text, "Choose your favorite colors and enjoy each picture." if book["language"] == "en" else "Elige tus colores favoritos y disfruta de cada dibujo.")

    # Pages 3–26: twelve illustrations and twelve intentionally blank reverse sides
    for scene in book["scenes"]:
        doc.text.addElement(P(stylename="PageStart"))
        add_svg(doc, doc.text, ROOT / "public" / scene["image"].lstrip("/"),
            scene["title"], scene["description"])
        doc.text.addElement(P(stylename="PageStart"))

    # Leave the final protective reverse page blank before the back cover.
    doc.text.addElement(P(stylename="PageStart"))

    # Page 27: back page
    add_heading(doc.text, book["title"], 1)
    add_text(doc.text, book["back"])
    footer = "12 original coloring illustrations · A4 portrait · KidsBooks" if book["language"] == "en" else "12 ilustraciones originales para colorear · A4 vertical · KidsBooks"
    add_text(doc.text, footer, "Centered")

    out_dir = Path(tempfile.mkdtemp(prefix="kidsbooks-odt-"))
    try:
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

        figure_descriptions = [cover_description] + [scene["description"] for scene in book["scenes"]]
        apply_figure_alternatives(destination, figure_descriptions)

        info = subprocess.run(["pdfinfo", str(destination)], check=True, capture_output=True, text=True).stdout
        required = ["Tagged:          yes", "Pages:           27", "Page size:"]
        for marker in required:
            if marker not in info:
                raise RuntimeError(f"{destination.name} failed PDF accessibility/page checks: missing {marker!r}\n{info}")
        if "Title:           " not in info or book["title"] not in info:
            raise RuntimeError(f"{destination.name} is missing its document title metadata.")

        # Confirm that cover, welcome and back matter occupy the intended pages.
        cover_text = subprocess.run(["pdftotext", "-f", "1", "-l", "1", str(destination), "-"],
            check=True, capture_output=True, text=True).stdout
        welcome_text = subprocess.run(["pdftotext", "-f", "2", "-l", "2", str(destination), "-"],
            check=True, capture_output=True, text=True).stdout
        back_text = subprocess.run(["pdftotext", "-f", "27", "-l", "27", str(destination), "-"],
            check=True, capture_output=True, text=True).stdout
        # PDF text extraction may wrap a long title or sentence across lines.
        # Compare normalized whitespace so visual line wrapping is not treated as missing content.
        normalize_text = lambda value: " ".join(value.split())
        if normalize_text(book["title"]) not in normalize_text(cover_text):
            raise RuntimeError(f"{destination.name}: the title is not present on page 1.")
        if normalize_text(book["welcomeTitle"]) not in normalize_text(welcome_text):
            raise RuntimeError(f"{destination.name}: the welcome page is not page 2.")
        if normalize_text(book["back"]) not in normalize_text(back_text):
            raise RuntimeError(f"{destination.name}: the back page content is missing from page 27.")

        # The reverse side after each coloring illustration must contain no text.
        for page_number in range(4, 27, 2):
            blank_text = subprocess.run(["pdftotext", "-f", str(page_number), "-l", str(page_number), str(destination), "-"],
                check=True, capture_output=True, text=True).stdout
            if blank_text.strip():
                raise RuntimeError(f"{destination.name}: protective reverse page {page_number} is not blank.")

        print(f"Generated tagged PDF with verified cover, welcome, 12 blank reverses and back page: {destination.name} (27 A4 pages)")
    finally:
        shutil.rmtree(out_dir, ignore_errors=True)

def main():
    manifest = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    for book in manifest:
        build_book(book)

if __name__ == "__main__":
    main()
