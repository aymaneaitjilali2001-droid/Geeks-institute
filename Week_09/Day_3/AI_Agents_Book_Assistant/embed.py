import json
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
CHUNKS_PATH = BASE_DIR / "output" / "chunks.json"
EMBEDDINGS_PATH = BASE_DIR / "output" / "embeddings.json"

EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "").strip()
EMBEDDING_DIM = int(os.getenv("EMBEDDING_DIM", "0"))

# Nombre de chunks envoyés en une seule requête.
BATCH_SIZE = 32

# L'API NVIDIA accepte le SDK OpenAI : on change seulement l'adresse.
client = OpenAI(
    api_key=os.getenv("NVIDIA_API_KEY", "").strip(),
    base_url=os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1").strip(),
)


def main():
    chunks = json.loads(CHUNKS_PATH.read_text(encoding="utf-8"))

    # Texte à transformer en vecteur : titres de la section + texte du chunk.
    texts = [chunk["text_for_embedding"] for chunk in chunks]

    vectors = []

    # Envoyer les textes par paquets de BATCH_SIZE.
    for start in range(0, len(texts), BATCH_SIZE):
        batch = texts[start : start + BATCH_SIZE]

        response = client.embeddings.create(
            model=EMBEDDING_MODEL,
            input=batch,
            extra_body={
                # "passage" pour les chunks du document,
                # "query" plus tard pour la question de l'utilisateur.
                "input_type": "passage",
                # Coupe la fin d'un texte trop long au lieu d'échouer.
                "truncate": "END",
            },
        )

        # Remettre les vecteurs dans le même ordre que les textes.
        for item in sorted(response.data, key=lambda d: d.index):
            vectors.append(item.embedding)

        print(f"{len(vectors)}/{len(texts)} chunks transformés")

    # Vérifier que chaque vecteur a la dimension attendue.
    for vector in vectors:
        if len(vector) != EMBEDDING_DIM:
            raise ValueError(
                f"Dimension {len(vector)} reçue, {EMBEDDING_DIM} attendue. "
                "Vérifie EMBEDDING_DIM dans .env."
            )

    # Ajouter le vecteur à chaque chunk.
    for chunk, vector in zip(chunks, vectors):
        chunk["embedding"] = vector

    EMBEDDINGS_PATH.write_text(json.dumps(chunks, ensure_ascii=False), encoding="utf-8")

    print(f"{len(chunks)} embeddings enregistrés dans {EMBEDDINGS_PATH}")
    print(f"Modèle : {EMBEDDING_MODEL} | dimension : {EMBEDDING_DIM}")


if __name__ == "__main__":
    main()
