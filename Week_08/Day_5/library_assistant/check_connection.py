import os
from dotenv import load_dotenv
from openai import OpenAI

# 1. Charger les variables du fichier .env
load_dotenv()

# 2. Récupérer les variables d'environnement
BASE_URL = os.getenv("BASE_URL")
MODEL = os.getenv("MODEL")
NVIDIA_API_KEY = os.getenv("NVIDIA_API_KEY")

# 3. Vérifier la configuration
if not BASE_URL:
    raise RuntimeError("BASE_URL est absent du fichier .env.")

if not MODEL:
    raise RuntimeError("MODEL est absent du fichier .env.")

if not NVIDIA_API_KEY or NVIDIA_API_KEY == "PASTE_YOUR_NVIDIA_KEY_HERE":
    raise RuntimeError("Configure NVIDIA_API_KEY dans le fichier .env.")

# 4. Créer le client NVIDIA
client = OpenAI(
    base_url=BASE_URL,
    api_key=NVIDIA_API_KEY,
    timeout=60.0,
    max_retries=0,
)

# 5. Envoyer une requête au modèle
response = client.chat.completions.create(
    model=MODEL,
    messages=[
        {
            "role": "user",
            "content": "Say hello in one short sentence.",
        }
    ],
    max_tokens=100,
)

# 6. Afficher la réponse
message = response.choices[0].message

if not message.content:
    raise RuntimeError("Le modèle n'a renvoyé aucune réponse.")

print("Réponse du modèle :", message.content)
