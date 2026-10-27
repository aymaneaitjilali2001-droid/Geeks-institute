# extract.py

from pathlib import Path

from docling.document_converter import DocumentConverter

BASE_DIR = Path(__file__).resolve().parent
PDF_PATH = BASE_DIR / "data" / "NovaTech_Company_Overview.pdf"
OUTPUT_DIR = BASE_DIR / "output"


def main():
    OUTPUT_DIR.mkdir(exist_ok=True)

    # Docling lit le PDF : texte, titres, tableaux, mise en page.
    converter = DocumentConverter()
    result = converter.convert(PDF_PATH)
    document = result.document

    # Enregistrer le résultat en Markdown (lisible) et en JSON (structuré).
    markdown_path = OUTPUT_DIR / "handbook.md"
    markdown_path.write_text(document.export_to_markdown(), encoding="utf-8")

    json_path = OUTPUT_DIR / "handbook.json"
    document.save_as_json(json_path)

    print(f"Markdown : {markdown_path}")
    print(f"JSON     : {json_path}")


if __name__ == "__main__":
    main()
