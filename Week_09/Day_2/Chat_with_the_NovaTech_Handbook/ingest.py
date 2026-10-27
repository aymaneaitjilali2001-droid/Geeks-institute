# ingest.py
#
# Étape 4 : ranger les vecteurs créés par embed.py dans Qdrant.
# C'est ce script qui crée le dossier QDRANT_PATH.

import json
import os
from pathlib import Path

from dotenv import load_dotenv
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, PointStruct, VectorParams

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
EMBEDDINGS_PATH = BASE_DIR / "output" / "embeddings.json"
MANIFEST_PATH = BASE_DIR / "output" / "manifest.json"

EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "").strip()
EMBEDDING_DIM = int(os.getenv("EMBEDDING_DIM", "0"))

QDRANT_PATH = os.getenv("QDRANT_PATH", "./qdrant_novatech").strip()
QDRANT_COLLECTION = os.getenv("QDRANT_COLLECTION", "novatech_handbook").strip()

# Chemin relatif -> relatif au dossier du projet, pas au terminal.
if not Path(QDRANT_PATH).is_absolute():
    QDRANT_PATH = str((BASE_DIR / QDRANT_PATH).resolve())


def main():
    # 1. Lire les chunks et leurs vecteurs créés par embed.py.
    chunks = json.loads(EMBEDDINGS_PATH.read_text(encoding="utf-8"))

    # Vérifier la dimension avant d'écrire quoi que ce soit.
    for chunk in chunks:
        if len(chunk["embedding"]) != EMBEDDING_DIM:
            raise ValueError(
                f"Le chunk {chunk['chunk_id']} a {len(chunk['embedding'])} "
                f"dimensions, {EMBEDDING_DIM} attendues. Relance embed.py."
            )

    # 2. Ouvrir Qdrant en local : le dossier QDRANT_PATH est créé ici.
    client = QdrantClient(path=QDRANT_PATH)

    # 3. Repartir d'une collection vide à chaque lancement,
    # pour ne pas garder d'anciens chunks après un nouveau découpage.
    if client.collection_exists(QDRANT_COLLECTION):
        client.delete_collection(QDRANT_COLLECTION)

    # size : nombre de valeurs par vecteur (2048 pour nemotron).
    # COSINE : on compare la direction des vecteurs, donc le sens du texte.
    client.create_collection(
        collection_name=QDRANT_COLLECTION,
        vectors_config=VectorParams(size=EMBEDDING_DIM, distance=Distance.COSINE),
    )

    # 4. Un point Qdrant = un identifiant + un vecteur + des infos (payload).
    # Le payload est renvoyé avec les résultats de recherche :
    # il sert à afficher le texte et à citer la source.
    points = [
        PointStruct(
            id=chunk["chunk_id"],
            vector=chunk["embedding"],
            payload={
                "chunk_id": chunk["chunk_id"],
                "text": chunk["text"],
                "headings": chunk["headings"],
                "pages": chunk["pages"],
            },
        )
        for chunk in chunks
    ]

    client.upsert(collection_name=QDRANT_COLLECTION, points=points)

    # 5. Vérifier que tous les points sont bien dans Qdrant.
    stored = client.count(QDRANT_COLLECTION).count

    if stored != len(chunks):
        raise RuntimeError(f"{stored} points dans Qdrant, {len(chunks)} attendus.")

    # 6. Manifest : garder le modèle et la dimension utilisés,
    # pour que la recherche utilise exactement les mêmes.
    manifest = {
        "embedding_model": EMBEDDING_MODEL,
        "vector_size": EMBEDDING_DIM,
        "collection_name": QDRANT_COLLECTION,
        "chunk_count": len(chunks),
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    client.close()

    print(f"{stored} chunks enregistrés dans la collection {QDRANT_COLLECTION}")
    print(f"Dossier Qdrant : {QDRANT_PATH}")
    print(f"Manifest       : {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
