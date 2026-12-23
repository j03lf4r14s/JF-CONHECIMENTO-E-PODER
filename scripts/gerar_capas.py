#!/usr/bin/env python3
"""Gera miniaturas WebP a partir da primeira página de cada PDF catalogado."""
from pathlib import Path
import re
import sys
from io import BytesIO
from urllib.request import Request, urlopen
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
# Capa editorial de referência para o material didático "As Tiras da Mafalda".
# O PDF é uma seleção temática de tiras, não uma edição comercial com capa própria.
remote_covers = {
    "as-tiras-da-mafalda-1-parte": "https://martinsfontespaulista.vteximg.com.br/arquivos/ids/666143-1000-1000/681733_ampliada.jpg?v=637261976555200000"
}
created = 0
errors = []
for book_id, relative_pdf in books:
    if book_id in remote_covers:
        try:
            request = Request(remote_covers[book_id], headers={"User-Agent": "Mozilla/5.0"})
            with urlopen(request, timeout=30) as response:
                image = Image.open(BytesIO(response.read())).convert("RGB")
            image.thumbnail((460, 680), Image.Resampling.LANCZOS)
            target = OUT / f"{book_id}.webp"
            image.save(target, "WEBP", quality=82, method=6)
            created += 1
            print(f"OK {book_id}: capa editorial de referência ({target.stat().st_size} bytes)")
            continue
        except Exception as exc:
            errors.append(f"Falha ao baixar capa de referência de {book_id}: {exc}")
            continue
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

# Verificação integral: abre todos os PDFs do repositório e renderiza cada página.
# Inclui arquivos ainda não cadastrados na biblioteca, para detectar PDFs quebrados.
all_pdfs = sorted((ROOT / "livros").rglob("*.pdf"))
valid_pdfs = 0
checked_pages = 0
for pdf_path in all_pdfs:
    relative = pdf_path.relative_to(ROOT)
    try:
        with fitz.open(pdf_path) as doc:
            if doc.page_count < 1:
                raise ValueError("PDF sem páginas")
            for page_number in range(doc.page_count):
                page = doc.load_page(page_number)
                # Renderização reduzida confirma que a página pode ser interpretada.
                pix = page.get_pixmap(matrix=fitz.Matrix(0.15, 0.15), alpha=False)
                if pix.width < 1 or pix.height < 1:
                    raise ValueError(f"Página {page_number + 1} sem dimensões válidas")
                checked_pages += 1
            valid_pdfs += 1
            print(f"PDF ÍNTEGRO: {relative} ({doc.page_count} páginas)")
    except Exception as exc:
        errors.append(f"PDF com falha: {relative}: {exc}")

print(f"\nVerificação integral: {valid_pdfs}/{len(all_pdfs)} PDFs; {checked_pages} páginas renderizadas.")

print(f"\nCapas geradas: {created}/{len(books)}")
if errors:
    print("\n".join(errors), file=sys.stderr)
    raise SystemExit(1)

# Execução associada à versão atual do catálogo na branch main.

# Atualizado para processar também os novos títulos adicionados ao catálogo.

# Capa de referência da Mafalda incluída no catálogo em 22/12/2026.

# Atualização do catálogo: nove novos títulos adicionados em 23/12/2026.
