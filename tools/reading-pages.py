"""Turns a Young Post article saved as PDF (the site's print view, Ctrl+P -> Save as PDF) into page pictures for the
weekly reading, with paragraph numbers in the margin so the questions can say "Paragraph 7".

Run:  python tools/reading-pages.py "<article.pdf>" "<output folder>"
Writes 1.png, 2.png ... (upload these to the article's Drive folder) and paragraphs.txt (each numbered paragraph's text,
for writing and checking the questions). Needs PyMuPDF (pip install pymupdf). Keep the output outside the repo:
the pictures are the newspaper's article, shown only to signed-in students.
"""
import collections
import os
import re
import sys

import pymupdf

SCALE = 2                 # pictures at twice the PDF's size, sharp on phones
MARGIN = 6                 # PDF points added on the left; the numbers sit in the page's own white margin
HEADER_BOTTOM = 28        # the browser's date line at the top of each printed page
FOOTER_TOP = 760          # the browser's URL and page count at the bottom
NEW_PARAGRAPH_GAP = 28    # body lines sit 24pt apart; a paragraph break is about 33pt
CREDIT = re.compile(r"first published by|^source:|^url:|^author:|^published:", re.I)
INK = (0.102, 0.392, 0.769)  # the site's sky blue (--sky, #1a64c4)


def body_font(doc):
    """The font most lines are set in: the article's body text."""
    counts = collections.Counter()
    for page in doc:
        for b in page.get_text("dict")["blocks"]:
            for line in b.get("lines", []):
                for s in line["spans"]:
                    counts[(s["font"], round(s["size"]))] += len(s["text"])
    return counts.most_common(1)[0][0]


def paragraphs(doc, font):
    """[(page index, top y, text)] for each body paragraph, in reading order."""
    out, last_text = [], ""
    for i, page in enumerate(doc):
        last_y = None
        for b in page.get_text("dict")["blocks"]:
            for line in b.get("lines", []):
                spans = line["spans"]
                text = "".join(s["text"] for s in spans).strip()
                y = line["bbox"][1]
                if not text or y < HEADER_BOTTOM or y > FOOTER_TOP:
                    continue
                if (spans[0]["font"], round(spans[0]["size"])) != font or CREDIT.search(text):
                    last_y, last_text = None, "."
                    continue
                # a page's first line carries on the paragraph from the page before unless that one had ended
                carries_on = last_y is None and out and out[-1][0] < i and not re.search(r"[.?!\"'’”]$", last_text)
                if carries_on or (last_y is not None and y - last_y <= NEW_PARAGRAPH_GAP):
                    out[-1] = (out[-1][0], out[-1][1], out[-1][2] + " " + text)
                else:
                    out.append((i, y, text))
                last_y, last_text = y, text
    return out


def render(doc, paras, outdir):
    """Each page without the browser's header and footer, widened on the left for the paragraph numbers."""
    by_page = collections.defaultdict(list)
    for n, (i, y, _) in enumerate(paras, 1):
        by_page[i].append((n, y))
    for i, page in enumerate(doc):
        # stop below the page's last line or picture, so a short last page isn't mostly blank paper
        ends = [b["bbox"][3] for b in page.get_text("dict")["blocks"] if HEADER_BOTTOM < b["bbox"][1] < FOOTER_TOP]
        clip = pymupdf.Rect(0, HEADER_BOTTOM, page.rect.width, min(FOOTER_TOP, max(ends, default=FOOTER_TOP) + 16))
        out = pymupdf.open()
        sheet = out.new_page(width=clip.width + MARGIN, height=clip.height)
        sheet.show_pdf_page(pymupdf.Rect(MARGIN, 0, MARGIN + clip.width, clip.height), doc, i, clip=clip)
        for n, y in by_page.get(i, []):
            sheet.insert_text((MARGIN + 8, y - HEADER_BOTTOM + 12), str(n), fontsize=12, fontname="helvetica-bold", color=INK)
        sheet.get_pixmap(matrix=pymupdf.Matrix(SCALE, SCALE)).save(os.path.join(outdir, f"{i + 1}.png"))
    return len(doc)


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    pdf, outdir = sys.argv[1], sys.argv[2]
    os.makedirs(outdir, exist_ok=True)
    doc = pymupdf.open(pdf)
    paras = paragraphs(doc, body_font(doc))
    pictures = render(doc, paras, outdir)
    with open(os.path.join(outdir, "paragraphs.txt"), "w", encoding="utf-8") as f:
        for n, (_, _, text) in enumerate(paras, 1):
            f.write(f"{n}. {text}\n\n")
    print(f"{len(paras)} paragraphs numbered on {pictures} pictures in {outdir}")


if __name__ == "__main__":
    main()
