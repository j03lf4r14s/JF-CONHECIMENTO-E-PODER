#!/usr/bin/env python3
"""Gera miniaturas WebP a partir da primeira página de cada PDF catalogado."""
from pathlib import Path
import re
import sys
import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "assets/js/app.js"
OUT = ROOT / "assets/capas"
source = APP.read_text(encoding="utf-8")
# Associa cada identificador do catálogo ao caminho real do respectivo PDF.
pattern = re.compile(r'\{id:"([^"]+)"(?:(?!\n\s*\{id:)[\s\S])*?file:"([^"]+\.pdf)"')
books = pattern.findall(source)
if not books:
    raise SystemExit("Nenhum livro foi localizado no catálogo app.js.")

OUT.mkdir(parents=True, exist_ok=True)
created = 0
errors = []
for book_id, relative_pdf in books:
    pdf_path = (ROOT / relative_pdf.removeprefix("./")).resolve()
    if not pdf_path.is_file():
        errors.append(f"PDF não encontrado: {relative_pdf} ({book_id})")
        continue
    try:
        with fitz.open(pdf_path) as doc:
            if doc.page_count < 1:
                raise ValueError("PDF sem páginas")
            page = doc.load_page(0)
            rect = page.rect
            scale = min(1.65, 460 / max(rect.width, 1))
            pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            image = pix.pil_image().convert("RGB")
            image.thumbnail((460, 680), Image.Resampling.LANCZOS)
            target = OUT / f"{book_id}.webp"
            image.save(target, "WEBP", quality=79, method=6)
            created += 1
            print(f"OK {book_id}: {target.stat().st_size} bytes")
    except Exception as exc:
        errors.append(f"Falha em {book_id}: {exc}")

print(f"\nCapas geradas: {created}/{len(books)}")
if errors:
    print("\n".join(errors), file=sys.stderr)
    raise SystemExit(1)

# Execução associada à versão atual do catálogo na branch main.

# Atualizado para processar também os novos títulos adicionados ao catálogo.
