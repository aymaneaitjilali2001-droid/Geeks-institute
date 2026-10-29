# chunk.py

import json
from pathlib import Path

from docling.chunking import HybridChunker
from docling_core.transforms.chunker.tokenizer.huggingface import HuggingFaceTokenizer
from docling_core.types.doc import DoclingDocument

BASE_DIR = Path(__file__).resolve().parent
DOCUMENT_PATH = BASE_DIR / "output" / "handbook.json"
CHUNKS_PATH = BASE_DIR / "output" / "chunks.json"

# Taille maximale d'un chunk, en tokens.
MAX_TOKENS = 512


def main():
    # 1. Recharger le document extrait par extract.py.
    document = DoclingDocument.load_from_json(DOCUMENT_PATH)

    # 2. Le tokenizer sert seulement à COMPTER les tokens de chaque chunk.
    tokenizer = HuggingFaceTokenizer.from_pretrained(
        model_name="sentence-transformers/all-MiniLM-L6-v2",
        max_tokens=MAX_TOKENS,
    )

    # 3. Découper selon la structure du document.
    # merge_peers=True : fusionne les petits morceaux voisins du même titre.
    chunker = HybridChunker(tokenizer=tokenizer, merge_peers=True)

    chunks = []

    for index, chunk in enumerate(chunker.chunk(dl_doc=document)):
        # Pages où se trouve ce chunk (utile pour citer la source).
        pages = sorted(
            {prov.page_no for item in chunk.meta.doc_items for prov in item.prov}
        )

        chunks.append(
            {
                "chunk_id": index,
                # Texte brut du chunk : à afficher comme source.
                "text": chunk.text,
                # Texte + titres de sa section : à utiliser pour l'embedding.
                "text_for_embedding": chunker.contextualize(chunk=chunk),
                "headings": chunk.meta.headings or [],
                "pages": pages,
            }
        )

    # 4. Enregistrer les chunks.
    CHUNKS_PATH.write_text(
        json.dumps(chunks, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print(f"{len(chunks)} chunks enregistrés dans {CHUNKS_PATH}")


if __name__ == "__main__":
    main()
