import os
import sys

from dotenv import load_dotenv
from openai import OpenAI, APIConnectionError, APIStatusError


# 1. Charger les variables du fichier .env
load_dotenv()

# 2. Récupérer les variables d'environnement
BASE_URL = os.getenv("BASE_URL")
MODEL = os.getenv("MODEL")
NVIDIA_API_KEY = os.getenv("NVIDIA_API_KEY")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "").strip()

# 3. Vérifier la configuration
if not BASE_URL:
    raise RuntimeError("BASE_URL est absent du fichier .env.")

if not MODEL or not EMBEDDING_MODEL or not BASE_URL:
    raise RuntimeError(
        "ERREUR : BASE_URL, MODEL et EMBEDDING_MODEL "
        "doivent être renseignés dans le fichier .env."
    )


if not NVIDIA_API_KEY or NVIDIA_API_KEY == "PASTE_YOUR_NVIDIA_KEY_HERE":
    raise RuntimeError("Configure NVIDIA_API_KEY dans le fichier .env.")

# 4. Créer le client NVIDIA
client = OpenAI(
    base_url=BASE_URL,
    api_key=NVIDIA_API_KEY,
    timeout=60.0,
    max_retries=0,
)


def main():
    print("=== Test de connexion NVIDIA ===")

    # 1. Tester le modèle de chat
    try:
        print(f"\n[1/2] Test Chat Completions : {MODEL}")

        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {
                    "role": "user",
                    "content": "Reply with a short greeting.",
                }
            ],
            max_tokens=40,
        )

        message = response.choices[0].message.content

        if not message:
            print("ERREUR : le modèle de chat n'a renvoyé aucun texte.")
            return 1

        print("SUCCÈS : modèle de chat accessible.")
        print("Réponse :", message)

    except APIStatusError as exc:
        print(
            f"ERREUR Chat : HTTP {exc.status_code}. "
            "Vérifie la clé, le modèle et les permissions."
        )
        return 1
    except APIConnectionError:
        print(
            "ERREUR Chat : connexion impossible ou délai dépassé. "
            "Vérifie Internet et la disponibilité de NVIDIA."
        )
        return 1
    except Exception as exc:
        print(f"ERREUR Chat : {type(exc).__name__}.")
        return 1

    # 2. Tester le modèle d'embedding
    try:
        print(f"\n[2/2] Test Embeddings : {EMBEDDING_MODEL}")

        result = client.embeddings.create(
            model=EMBEDDING_MODEL,
            input=["Hello, this is a connection test."],
            extra_body={"input_type": "query"},
        )

        if not result.data or not result.data[0].embedding:
            print("ERREUR : aucun vecteur n'a été renvoyé.")
            return 1

        dimensions = len(result.data[0].embedding)

        print("SUCCÈS : modèle d'embedding accessible.")
        print(f"Dimensions du vecteur : {dimensions}")

    except APIStatusError as exc:
        print(
            f"ERREUR Embeddings : HTTP {exc.status_code}. "
            "Vérifie la clé, le nom du modèle et ses permissions."
        )
        return 1
    except APIConnectionError:
        print("ERREUR Embeddings : connexion impossible ou délai dépassé.")
        return 1
    except Exception as exc:
        print(f"ERREUR Embeddings : {type(exc).__name__}.")
        return 1

    print("\nSUCCÈS : les deux modèles sont accessibles.")
    print("Tu peux passer à l'étape suivante de ton assistant.")
    print("Qdrant et le tool calling ne sont pas testés ici.")

    return 0


if __name__ == "__main__":
    sys.exit(main())
