# tools.py

import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI
from qdrant_client import QdrantClient

from database import insert_registration


# ============================================================
# 1. CHARGEMENT DE LA CONFIGURATION
# ============================================================

load_dotenv()

BASE_URL = os.getenv(
    "BASE_URL",
    "https://integrate.api.nvidia.com/v1",
).strip()

NVIDIA_API_KEY = os.getenv("NVIDIA_API_KEY", "").strip()

EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "nvidia/nemotron-3.5-embed-1b").strip()

# Les paramètres Qdrant viennent du fichier .env.
# La configuration MongoDB est gérée par database.py.
QDRANT_PATH = os.getenv("QDRANT_PATH", "./qdrant_bootcamp_data")

QDRANT_COLLECTION = os.getenv("QDRANT_COLLECTION", "bootcamp_faqs")

# Le manifest est créé par le script d'ingestion.
BASE_DIR = Path(__file__).resolve().parent
MANIFEST_PATH = BASE_DIR / "bootcamp_faqs_manifest.json"


# ============================================================
# 2. CRÉATION DES CLIENTS
# ============================================================

# Client NVIDIA : transforme les questions en vecteurs.
nvidia_client = OpenAI(
    api_key=NVIDIA_API_KEY,
    base_url=BASE_URL,
    timeout=60.0,
    max_retries=2,
)

# Client Qdrant : recherche les FAQ.
# Ne lance pas plusieurs processus utilisant simultanément
# le même dossier de stockage local Qdrant.
qdrant_client = QdrantClient(
    path=str((BASE_DIR / QDRANT_PATH).resolve())
    if not Path(QDRANT_PATH).is_absolute()
    else QDRANT_PATH
)


# ============================================================
# 3. SCHÉMAS DES DEUX OUTILS POUR LE MODÈLE
# ============================================================

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_similar_embeddings",
            "description": (
                "Retrieve relevant bootcamp FAQ information from the knowledge base."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {
                        "type": "string",
                        "description": "The visitor's bootcamp question.",
                    },
                    "limit": {
                        "type": "integer",
                        "description": ("Number of similar FAQ records to retrieve."),
                        "default": 3,
                    },
                },
                "required": ["text"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "save_profile_info",
            "description": (
                "Save confirmed bootcamp registration details. "
                "Call only after the visitor explicitly confirms "
                "the complete profile."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "full_name": {"type": "string"},
                    "phone": {"type": "string"},
                    "email": {"type": "string"},
                    "age": {"type": "integer"},
                    "level_education": {"type": "string"},
                    "city": {"type": "string"},
                },
                "required": [
                    "full_name",
                    "phone",
                    "email",
                    "age",
                    "level_education",
                    "city",
                ],
                "additionalProperties": False,
            },
            "strict": True,
        },
    },
]


# ============================================================
# 4. OUTIL N° 1 : RECHERCHER LES FAQ SIMILAIRES
# ============================================================


def get_similar_embeddings(text: str, limit: int = 3) -> dict:
    """
    Recherche les FAQ les plus similaires à la question du visiteur.

    Retourne un dictionnaire compatible avec JSON.
    """

    # Vérifier que la question est une chaîne non vide.
    if not isinstance(text, str) or not text.strip():
        return {
            "ok": False,
            "error": "invalid_query",
            "message": "La question ne doit pas être vide.",
        }

    # La limite doit être un entier entre 1 et 5.
    # bool est exclu car True et False sont des sous-types de int.
    if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= 5:
        return {
            "ok": False,
            "error": "invalid_limit",
            "message": "limit doit être un entier entre 1 et 5.",
        }

    try:
        # Lire le manifest pour vérifier le modèle et la dimension
        # utilisés pendant l'ingestion.
        if not MANIFEST_PATH.exists():
            return {
                "ok": False,
                "error": "missing_manifest",
                "message": ("Manifest absent. Lance d'abord l'ingestion des FAQ."),
            }

        with MANIFEST_PATH.open("r", encoding="utf-8") as file:
            manifest = json.load(file)

        # Ne pas mélanger les vecteurs de modèles différents.
        if manifest.get("embedding_model") != EMBEDDING_MODEL:
            return {
                "ok": False,
                "error": "embedding_model_mismatch",
                "message": (
                    "Le modèle configuré ne correspond pas au modèle "
                    "utilisé pendant l'ingestion."
                ),
            }

        vector_size = manifest.get("vector_size")

        if not isinstance(vector_size, int) or vector_size <= 0:
            return {
                "ok": False,
                "error": "invalid_manifest",
                "message": "La dimension des vecteurs est invalide.",
            }

        # Vérifier que la collection existe.
        if not qdrant_client.collection_exists(QDRANT_COLLECTION):
            return {
                "ok": False,
                "error": "collection_not_found",
                "message": (f"La collection {QDRANT_COLLECTION} n'existe pas."),
            }

        # Vérifier la dimension configurée dans Qdrant.
        collection_info = qdrant_client.get_collection(QDRANT_COLLECTION)

        stored_size = collection_info.config.params.vectors.size

        if stored_size != vector_size:
            return {
                "ok": False,
                "error": "vector_dimension_mismatch",
                "message": (
                    "La dimension de Qdrant ne correspond pas à celle du manifest."
                ),
            }

        # Transformer la question du visiteur en embedding.
        # input_type=query est adapté à une question de recherche.
        response = nvidia_client.embeddings.create(
            model=EMBEDDING_MODEL,
            input=text.strip(),
            extra_body={
                "input_type": "query",
                "truncate": "END",
            },
        )

        # Récupérer le vecteur généré par NVIDIA.
        query_vector = response.data[0].embedding

        # Vérifier que la dimension correspond à celle de Qdrant.
        if len(query_vector) != vector_size:
            return {
                "ok": False,
                "error": "query_dimension_mismatch",
                "message": (
                    "L'embedding de la question a une dimension "
                    "différente de celle des FAQ."
                ),
            }

        # Effectuer une vraie recherche de similarité dans Qdrant.
        search_response = qdrant_client.query_points(
            collection_name=QDRANT_COLLECTION,
            query=query_vector,
            limit=limit,
            with_payload=True,
            with_vectors=False,
        )

        # Préparer les résultats pour les rendre compatibles avec JSON.
        results = []

        for point in search_response.points:
            payload = point.payload or {}

            results.append(
                {
                    "faq_id": payload.get("faq_id", point.id),
                    "question": payload.get("question"),
                    "answer": payload.get("answer"),
                    "category": payload.get("category"),
                    "source_filename": payload.get("source_filename"),
                    "similarity_score": float(point.score),
                }
            )

        # Une recherche réussie peut ne retourner aucun résultat.
        if not results:
            return {
                "ok": True,
                "results": [],
                "message": "Aucune FAQ similaire trouvée.",
            }

        return {
            "ok": True,
            "results": results,
            "count": len(results),
        }

    except Exception as exc:
        # Une erreur de connexion ou de recherche est différente
        # d'une recherche réussie qui n'a trouvé aucun résultat.
        return {
            "ok": False,
            "error": "search_failed",
            "message": (f"Échec de la recherche : {type(exc).__name__}: {exc}"),
        }


# ============================================================
# 5. OUTIL N° 2 : ENREGISTRER UN PROFIL
# ============================================================

EXPECTED_PROFILE_FIELDS = {
    "full_name",
    "phone",
    "email",
    "age",
    "level_education",
    "city",
}


def save_profile_info(
    arguments: dict,
    *,
    visitor_confirmed: bool = False,
) -> dict:
    """
    Enregistre une demande d'inscription dans MongoDB.

    IMPORTANT :
    visitor_confirmed doit être fourni par le code de l'application,
    après confirmation explicite du visiteur.
    Ce paramètre ne fait PAS partie du schéma présenté au modèle.

    Ordre des étapes :
    1. Valider et normaliser les six champs.
    2. Sans confirmation : ne rien enregistrer et renvoyer les valeurs
       validées, pour que l'assistant les affiche dans le récapitulatif.
    3. Avec confirmation : enregistrer dans MongoDB.
    """

    # Vérifier le type des arguments.
    if not isinstance(arguments, dict):
        return {
            "ok": False,
            "error": "invalid_arguments",
            "message": "Les données du profil doivent être un objet.",
        }

    # Refuser les champs manquants.
    missing_fields = EXPECTED_PROFILE_FIELDS - set(arguments.keys())

    # Refuser les champs inattendus.
    unexpected_fields = set(arguments.keys()) - EXPECTED_PROFILE_FIELDS

    if missing_fields or unexpected_fields:
        return {
            "ok": False,
            "error": "invalid_fields",
            "missing_fields": sorted(missing_fields),
            "unexpected_fields": sorted(unexpected_fields),
        }

    # Vérifier les types et normaliser les champs textuels.
    text_fields = [
        "full_name",
        "phone",
        "email",
        "level_education",
        "city",
    ]

    profile = {}

    for field in text_fields:
        value = arguments[field]

        # Refuser les valeurs qui ne sont pas des chaînes.
        if not isinstance(value, str):
            return {
                "ok": False,
                "error": "invalid_field_type",
                "message": f"{field} doit être une chaîne de caractères.",
            }

        # Supprimer les espaces en début et en fin de valeur.
        value = value.strip()

        # Refuser les chaînes vides.
        if not value:
            return {
                "ok": False,
                "error": "empty_field",
                "message": f"Le champ {field} ne doit pas être vide.",
            }

        profile[field] = value

    # Normaliser l'adresse email.
    profile["email"] = profile["email"].lower()

    # Validation simple du format de l'email.
    email_pattern = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"

    if not re.fullmatch(email_pattern, profile["email"]):
        return {
            "ok": False,
            "error": "invalid_email",
            "message": "L'adresse email n'est pas valide.",
        }

    # Vérifier l'âge : un booléen ne doit pas être accepté comme entier.
    age = arguments["age"]

    if isinstance(age, bool) or not isinstance(age, int) or age <= 0:
        return {
            "ok": False,
            "error": "invalid_age",
            "message": "L'âge doit être un entier strictement positif.",
        }

    profile["age"] = age

    # Le téléphone reste une chaîne pour conserver + et les zéros.
    # Exemple : "+2120612345678" ne doit pas devenir un nombre.
    # On ne convertit donc jamais ce champ en int.

    # Le modèle ne doit pas pouvoir déclarer lui-même qu'il a reçu
    # la confirmation du visiteur.
    # Les champs sont déjà validés : on les renvoie pour le récapitulatif.
    if visitor_confirmed is not True:
        return {
            "ok": False,
            "error": "confirmation_required",
            "message": (
                "Profil valide. Affiche ces valeurs au visiteur "
                "et demande-lui une confirmation explicite."
            ),
            "validated_profile": profile,
        }

    # L'application doit fournir le véritable horodatage
    # du consentement après confirmation explicite.
    consent_at = datetime.now(timezone.utc)
    profile["consent_at"] = consent_at

    # La couche database.py gère l'insertion,
    # l'index unique et les erreurs MongoDB.
    return insert_registration(profile)


# ============================================================
# 6. PETIT TEST LOCAL
# ============================================================

if __name__ == "__main__":
    # Tester la recherche avec une question.
    # Ce test appelle réellement NVIDIA et Qdrant.
    result = get_similar_embeddings(
        text="What technologies will I learn?",
        limit=3,
    )

    # Afficher le résultat sous forme de JSON lisible.
    print(json.dumps(result, indent=2, ensure_ascii=False))
