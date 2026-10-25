import json
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI
from pydantic import BaseModel, ConfigDict


# 1. Charger la configuration
load_dotenv()

BASE_URL = os.getenv("BASE_URL")
MODEL = os.getenv("MODEL")
API_KEY = os.getenv("NVIDIA_API_KEY")

if not BASE_URL or not MODEL or not API_KEY:
    raise RuntimeError("Vérifie BASE_URL, MODEL et NVIDIA_API_KEY dans .env.")

if API_KEY == "PASTE_YOUR_NVIDIA_KEY_HERE":
    raise RuntimeError("Configure une véritable clé API NVIDIA.")


# 2. Définir le schéma Pydantic minimal
class ConnectionResult(BaseModel):
    model_config = ConfigDict(extra="forbid")
    ok: bool


# 3. Créer le client NVIDIA
client = OpenAI(
    base_url=BASE_URL,
    api_key=API_KEY,
    timeout=60.0,
    max_retries=0,
)


# 4. Préparer le résultat du test
checkpoint = {
    "model": MODEL,
    "response_format_accepted": False,
    "output_validated": False,
    "error": None,
}

try:
    # 5. Tester response_format avec le mode parse
    response = client.beta.chat.completions.parse(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": ("Return an object with the boolean field ok set to true."),
            },
            {
                "role": "user",
                "content": 'Return {"ok": true}.',
            },
        ],
        response_format=ConnectionResult,
    )

    # Si la requête aboutit, le serveur a accepté le paramètre.
    checkpoint["response_format_accepted"] = True

    # 6. Vérifier la réponse analysée et validée
    parsed = response.choices[0].message.parsed

    if isinstance(parsed, ConnectionResult) and parsed.ok is True:
        checkpoint["output_validated"] = True
        print("SUCCESS: structured output is supported for this request.")
        print("Validated result:", parsed.model_dump())
    else:
        checkpoint["error"] = (
            "The response was accepted, but the parsed result "
            "was missing or did not contain ok=True."
        )
        print("The request succeeded, but validation did not pass.")

except Exception as exc:
    # Ne pas afficher les identifiants ni les en-têtes de la requête.
    checkpoint["error"] = (
        f"{type(exc).__name__}: {str(exc).replace(API_KEY, '[REDACTED]')}"
    )
    print("Structured-output compatibility test failed.")
    print("Error:", checkpoint["error"])

finally:
    # 7. Enregistrer le checkpoint sans la clé API
    output_path = Path(__file__).with_name("structured_output_checkpoint.json")
    output_path.write_text(
        json.dumps(checkpoint, indent=2),
        encoding="utf-8",
    )

    print("\nCheckpoint saved to:", output_path.name)
    print("response_format accepted:", checkpoint["response_format_accepted"])
    print("output validated:", checkpoint["output_validated"])
