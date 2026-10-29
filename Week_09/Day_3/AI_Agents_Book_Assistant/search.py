# search.py
#
# Étape 5 : chercher dans Qdrant les chunks les plus proches d'une question.

import json
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI
from qdrant_client import QdrantClient

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
MANIFEST_PATH = BASE_DIR / "output" / "manifest.json"

QDRANT_PATH = os.getenv("QDRANT_PATH", "./qdrant_agents_book").strip()

# Chemin relatif -> relatif au dossier du projet, pas au terminal.
if not Path(QDRANT_PATH).is_absolute():
    QDRANT_PATH = str((BASE_DIR / QDRANT_PATH).resolve())

# Nombre de chunks renvoyés pour une question.
TOP_K = 3

# Même client que embed.py : l'API NVIDIA accepte le SDK OpenAI.
client = OpenAI(
    api_key=os.getenv("NVIDIA_API_KEY", "").strip(),
    base_url=os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1").strip(),
)


def embed_query(question, model):
    response = client.embeddings.create(
        model=model,
        input=[question],
        extra_body={
            # "query" pour la question (les chunks ont été indexés en "passage").
            "input_type": "query",
            "truncate": "END",
        },
    )
    return response.data[0].embedding


def search(question, top_k=TOP_K):
    # 1. Lire le manifest : même modèle et même collection que ingest.py.
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    # 2. Transformer la question en vecteur.
    vector = embed_query(question, manifest["embedding_model"])

    if len(vector) != manifest["vector_size"]:
        raise ValueError(
            f"Dimension {len(vector)} reçue, {manifest['vector_size']} attendue. "
            "Relance embed.py puis ingest.py."
        )

    # 3. Chercher les points les plus proches dans Qdrant.
    qdrant = QdrantClient(path=QDRANT_PATH)
    try:
        results = qdrant.query_points(
            collection_name=manifest["collection_name"],
            query=vector,
            limit=top_k,
        ).points
    finally:
        qdrant.close()

    # 4. Garder seulement ce qui sert à afficher et citer la source.
    return [
        {
            "score": round(point.score, 3),
            "text": point.payload["text"],
            "headings": point.payload["headings"],
            "pages": point.payload["pages"],
        }
        for point in results
    ]


def main():
    question = input("Question : ").strip()
    if not question:
        print("Pose une question.")
        return

    for rank, result in enumerate(search(question), start=1):
        print(f"\n#{rank} | score {result['score']} | pages {result['pages']}")
        print(f"Section : {' > '.join(result['headings'])}")
        print(result["text"][:400] + "...")


if __name__ == "__main__":
    main()
