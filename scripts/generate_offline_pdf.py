"""Gera o PDF usando o mesmo conteúdo do guia HTML autossuficiente."""

from html import escape
from html.parser import HTMLParser
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]


class GuideParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_main = False
        self.skip = 0
        self.block = ""
        self.parts: list[str] = []
        self.blocks: list[tuple[str, str]] = []
        self.link = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "main":
            self.in_main = True
        if not self.in_main:
            return
        if tag == "div" and ("class", "actions") in attrs or self.skip and tag == "div":
            self.skip += 1
        if self.skip:
            return
        if tag in {"h1", "h2", "h3", "p", "li", "small", "strong"} and not self.block:
            self.block, self.parts = tag, []
        elif tag == "a" and self.block == "li":
            self.link = next((value or "" for key, value in attrs if key == "href"), "")
        elif tag == "br" and self.block:
            self.parts.append(" | ")

    def handle_data(self, data: str) -> None:
        if self.in_main and self.block and not self.skip:
            self.parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "a" and self.link:
            self.parts.append(f" ({self.link})")
            self.link = ""
        if tag == "div" and self.skip:
            self.skip -= 1
        elif tag == self.block and not self.skip:
            self.blocks.append((tag, " ".join("".join(self.parts).split())))
            self.block, self.parts = "", []
        if tag == "main":
            self.in_main = False


def page_frame(canvas: Canvas, document: SimpleDocTemplate) -> None:
    canvas.saveState()
    width, height = document.pagesize
    canvas.setFillColor(colors.HexColor("#bc1930"))
    canvas.rect(0, height - 22 * mm, width, 22 * mm, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("GuideBold", 13)
    canvas.drawString(17 * mm, height - 13 * mm, "Foi picado? Vá ao hospital. SAMU 192")
    canvas.setFillColor(colors.HexColor("#55655b"))
    canvas.setFont("Guide", 8)
    canvas.drawString(
        17 * mm, 12 * mm, "Ceará Científico | Alerta Peçonhentos Sertão Central"
    )
    canvas.drawRightString(width - 17 * mm, 12 * mm, f"Página {document.page}")
    canvas.restoreState()


def generate() -> None:
    fonts = Path("C:/Windows/Fonts")
    pdfmetrics.registerFont(TTFont("Guide", str(fonts / "arial.ttf")))
    pdfmetrics.registerFont(TTFont("GuideBold", str(fonts / "arialbd.ttf")))
    parser = GuideParser()
    parser.feed((ROOT / "public/guia-offline.html").read_text(encoding="utf-8"))
    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            "Body",
            fontName="Guide",
            fontSize=10,
            leading=14,
            spaceAfter=5,
            alignment=TA_LEFT,
        )
    )
    for name, size in [("TitleGuide", 22), ("SectionGuide", 15), ("HospitalGuide", 11)]:
        styles.add(
            ParagraphStyle(
                name,
                parent=styles["Body"],
                fontName="GuideBold",
                fontSize=size,
                leading=size * 1.25,
                textColor=colors.HexColor("#155e3a"),
                spaceBefore=12,
                keepWithNext=True,
            )
        )
    content = []
    blocks = parser.blocks
    index = 0
    while index < len(blocks):
        tag, text = blocks[index]
        style = {"h1": "TitleGuide", "h2": "SectionGuide", "h3": "HospitalGuide"}.get(
            tag, "Body"
        )
        paragraph = Paragraph(escape(text), styles[style])
        if tag == "h3" and index + 1 < len(blocks) and blocks[index + 1][0] == "p":
            content.append(
                KeepTogether(
                    [paragraph, Paragraph(escape(blocks[index + 1][1]), styles["Body"])]
                )
            )
            index += 1
        else:
            content.append(paragraph)
        if tag == "li":
            content.append(Spacer(1, 2 * mm))
        index += 1
    destination = ROOT / "public/guia-emergencia.pdf"
    document = SimpleDocTemplate(
        str(destination),
        pagesize=(210 * mm, 297 * mm),
        leftMargin=17 * mm,
        rightMargin=17 * mm,
        topMargin=29 * mm,
        bottomMargin=22 * mm,
        title="Guia de emergência — Alerta Peçonhentos Sertão Central",
        author="Ceará Científico",
    )
    document.build(content, onFirstPage=page_frame, onLaterPages=page_frame)
    print(f"PDF criado: {destination}")


if __name__ == "__main__":
    generate()
