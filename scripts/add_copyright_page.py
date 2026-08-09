#!/usr/bin/env python3
"""
Adds a standardized Copyright & IP Notice page to the end of every PDF
in mini_books/ and book_download/, using Leo Kendrick's IP notice text
covering the KODE-X system, the 8 archetypes, images, affinity zone
paradigms, and frameworks.
"""
import io
import os
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from pypdf import PdfReader, PdfWriter

ARCHETYPES = [
    "Miao — The Huntress",
    "Kenji — The Warrior",
    "Kaito — The Alchemist",
    "Vex — The Maiden",
    "Jinx — The Queen",
    "Rai — The King",
    "Shin — The Mystic",
    "Yuji — The Knight",
]

NOTICE_TITLE = "© Copyright & Intellectual Property Notice"

NOTICE_BODY = [
    "The KODE-X system — including the eight (8) archetype \u201cSigns,\u201d all associated names, "
    "characters, artwork, portraits, illustrations, affinity zone paradigms (SS / SD / DS / DD), "
    "the underlying calculation methodology, frameworks, teachings, and systems presented in this "
    "document — is the original intellectual property of Leo Kendrick. All rights reserved \u00a9 2025.",
    "",
    "The Eight KODE-X Archetypes (Signs):",
]

NOTICE_FOOTER = [
    "Sharing, quoting, and redistribution of this material (including images, character "
    "descriptions, scrolls, and this book) is permitted provided that Leo Kendrick is clearly "
    "acknowledged as the original owner and creator of the KODE-X system in any reproduction, "
    "excerpt, or derivative reference.",
    "",
    "No commercial use, resale, or claim of authorship is permitted without express written consent "
    "from Leo Kendrick.",
]

DARK_BG = HexColor("#05060a")
ACCENT = HexColor("#00f5ff")
TEXT_MAIN = HexColor("#e8e8ec")
TEXT_DIM = HexColor("#9a9aa5")


def wrap_text(text, font_name, font_size, max_width, c):
    words = text.split(" ")
    lines = []
    current = ""
    for w in words:
        trial = (current + " " + w).strip()
        if c.stringWidth(trial, font_name, font_size) <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = w
    if current:
        lines.append(current)
    return lines


def build_notice_page_pdf():
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=LETTER)
    width, height = LETTER

    # Background
    c.setFillColor(DARK_BG)
    c.rect(0, 0, width, height, fill=1, stroke=0)

    margin = 0.9 * inch
    max_width = width - 2 * margin
    y = height - 1.1 * inch

    # Title
    c.setFillColor(ACCENT)
    c.setFont("Helvetica-Bold", 16)
    c.drawString(margin, y, NOTICE_TITLE)
    y -= 0.15 * inch
    c.setStrokeColor(ACCENT)
    c.setLineWidth(1)
    c.line(margin, y, width - margin, y)
    y -= 0.35 * inch

    # Body paragraphs
    c.setFont("Helvetica", 10.5)
    for para in NOTICE_BODY:
        if para == "":
            y -= 0.14 * inch
            continue
        c.setFillColor(TEXT_MAIN)
        lines = wrap_text(para, "Helvetica", 10.5, max_width, c)
        for line in lines:
            c.drawString(margin, y, line)
            y -= 0.22 * inch
        y -= 0.06 * inch

    # Archetype list (2 columns)
    col_w = max_width / 2
    c.setFont("Helvetica", 10.5)
    start_y = y
    for i, name in enumerate(ARCHETYPES):
        col = i // 4
        row = i % 4
        x = margin + col * col_w
        yy = start_y - row * 0.24 * inch
        c.setFillColor(ACCENT)
        c.drawString(x, yy, "\u25c6")
        c.setFillColor(TEXT_MAIN)
        c.drawString(x + 0.18 * inch, yy, name)
    y = start_y - 4 * 0.24 * inch - 0.3 * inch

    # Footer paragraphs
    c.setFont("Helvetica", 10)
    for para in NOTICE_FOOTER:
        if para == "":
            y -= 0.12 * inch
            continue
        c.setFillColor(TEXT_DIM)
        lines = wrap_text(para, "Helvetica", 10, max_width, c)
        for line in lines:
            c.drawString(margin, y, line)
            y -= 0.2 * inch
        y -= 0.06 * inch

    # Bottom brand line
    c.setFillColor(ACCENT)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(margin, 0.7 * inch, "KODE-X \u00b7 Created by Leo Kendrick \u00b7 Sydney, Australia")
    c.setFillColor(TEXT_DIM)
    c.setFont("Helvetica", 9)
    c.drawRightString(width - margin, 0.7 * inch, "\u00a9 2025 \u00b7 All Rights Reserved")

    c.showPage()
    c.save()
    buf.seek(0)
    return buf


def append_notice_to_pdf(src_path, notice_buf):
    reader = PdfReader(src_path)
    notice_reader = PdfReader(notice_buf)
    writer = PdfWriter()
    for page in reader.pages:
        writer.add_page(page)
    for page in notice_reader.pages:
        writer.add_page(page)
    tmp_path = src_path + ".tmp"
    with open(tmp_path, "wb") as f:
        writer.write(f)
    os.replace(tmp_path, src_path)


def main():
    targets = []
    mini_books_dir = "mini_books"
    book_dir = "book_download"
    for d in (mini_books_dir, book_dir):
        if os.path.isdir(d):
            for fn in sorted(os.listdir(d)):
                if fn.lower().endswith(".pdf"):
                    targets.append(os.path.join(d, fn))

    print(f"Found {len(targets)} PDF(s) to update:")
    for t in targets:
        print(" -", t)

    for t in targets:
        notice_buf = build_notice_page_pdf()  # fresh buffer per file
        append_notice_to_pdf(t, notice_buf)
        print(f"Updated: {t}")

    print("Done.")


if __name__ == "__main__":
    main()
