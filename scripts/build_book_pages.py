"""Render every page of Dr. Mahjoub's book «آفرین فردوسی» to an image.

Search results from the book carry their PDF page number ("#page=N"); the
search page shows public/book/p-N.jpg for them, so the reader sees the
printed page itself and not only the OCR text.

Run with: D:\\rag\\venv\\Scripts\\python.exe -I scripts\\build_book_pages.py
"""
from pathlib import Path

import pymupdf

PDF = Path(r"C:\Users\LENOVO\Downloads\afarin.karaketab.com.pdf")
OUT = Path(__file__).resolve().parent.parent / "public" / "book"
WIDTH = 900


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(PDF)
    for i, page in enumerate(doc, start=1):
        zoom = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), colorspace=pymupdf.csGRAY)
        (OUT / f"p-{i}.jpg").write_bytes(pix.tobytes("jpeg", jpg_quality=72))
    print(doc.page_count, "pages")


if __name__ == "__main__":
    main()
