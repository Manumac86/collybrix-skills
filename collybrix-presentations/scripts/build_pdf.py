#!/usr/bin/env python3
"""
Convierte un deck Collybrix en HTML a PDF (apaisado, 1 slide por página).

Uso:
    python scripts/build_pdf.py presentacion.html
    python scripts/build_pdf.py presentacion.html salida.pdf

Requiere: playwright (con Chromium).  El CSS de impresión de theme.css ya
apila las slides a 1280×720 por página; este script solo dispara el render.
"""
import sys
import os
from pathlib import Path
from playwright.sync_api import sync_playwright


def build(html_path: str, pdf_path: str | None = None) -> str:
    html = Path(html_path).resolve()
    if not html.exists():
        sys.exit(f"No existe el HTML: {html}")
    if pdf_path is None:
        pdf_path = str(html.with_suffix(".pdf"))
    pdf_path = str(Path(pdf_path).resolve())

    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])
        page = browser.new_page()
        page.goto(html.as_uri(), wait_until="networkidle")
        # Asegura que las fuentes web (Montserrat/Nunito) estén listas
        try:
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(600)
        except Exception:
            page.wait_for_timeout(800)
        page.emulate_media(media="print")
        page.pdf(
            path=pdf_path,
            width="1280px",
            height="720px",
            print_background=True,
            margin={"top": "0", "bottom": "0", "left": "0", "right": "0"},
            prefer_css_page_size=True,
        )
        browser.close()
    return pdf_path


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Uso: python scripts/build_pdf.py deck.html [salida.pdf]")
    out = build(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
    print(f"PDF generado: {out}")
