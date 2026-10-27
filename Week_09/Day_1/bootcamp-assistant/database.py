import os
from datetime import datetime, timezone

from dotenv import load_dotenv
from pymongo import MongoClient, ASCENDING
from pymongo.errors import DuplicateKeyError, PyMongoError

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")

if not MONGODB_URI:
    raise RuntimeError("MONGODB_URI est absente du fichier .env")

client = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=5000,
)

db = client["bootcamp"]
registrations = db["registrations"]


def initialize_database():
    """Vérifie la connexion et crée l'index unique."""
    client.admin.command("ping")

    registrations.create_index(
        [("email", ASCENDING)],
        unique=True,
        name="unique_normalized_email",
    )


def insert_registration(profile: dict) -> dict:
    """Insère une inscription sans remplacer un profil existant."""
    try:
        now = datetime.now(timezone.utc)

        document = {
            **profile,
            "status": "lead",
            "created_at": now,
            "consent_at": profile.get("consent_at", now),
        }

        result = registrations.insert_one(document)

        if not result.acknowledged:
            return {
                "ok": False,
                "status": "write_not_acknowledged",
            }

        return {
            "ok": True,
            "status": "created",
            "registration_id": str(result.inserted_id),
        }

    except DuplicateKeyError:
        return {
            "ok": False,
            "status": "already_registered",
        }

    except PyMongoError:
        return {
            "ok": False,
            "status": "database_unavailable",
        }
