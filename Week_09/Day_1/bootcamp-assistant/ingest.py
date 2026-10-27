# ============================================================
# 1. IMPORTER LES BIBLIOTHÈQUES NÉCESSAIRES
# ============================================================

import json  # Lire et écrire des fichiers au format JSON
import os  # Lire les variables d'environnement
import sys  # Arrêter le programme en cas d'erreur
from pathlib import Path  # Manipuler les chemins des fichiers

import pandas as pd  # Lire et manipuler les données du CSV
from dotenv import load_dotenv  # Charger les variables du fichier .env
from openai import OpenAI  # Appeler l'API compatible OpenAI de NVIDIA
from qdrant_client import QdrantClient, models  # Stocker les vecteurs dans Qdrant


# ============================================================
# 2. CHARGER LA CONFIGURATION
# ============================================================

# Charge les variables définies dans le fichier .env.
load_dotenv()

# Adresse de l'API NVIDIA.
BASE_URL = os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1").strip()

# Clé API NVIDIA : elle reste dans .env, jamais directement dans le code.
API_KEY = os.getenv("NVIDIA_API_KEY", "").strip()

# Nom du modèle qui transforme les textes en vecteurs.
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "nvidia/nemotron-3.5-embed-1b").strip()


# ============================================================
# 3. DÉFINIR LES CHEMINS ET LES NOMS
# ============================================================

# Dossier dans lequel se trouve ce fichier Python.
BASE_DIR = Path(__file__).resolve().parent

# Chemin du fichier contenant les questions et les réponses.
CSV_PATH = BASE_DIR / "bootcamp_faq.csv"

# Dossier où Qdrant stockera les données sur le disque.
QDRANT_PATH = BASE_DIR / "qdrant_bootcamp_data"

# Nom de la collection qui contiendra les FAQ.
COLLECTION_NAME = "bootcamp_faqs"

# Fichier qui mémorise le modèle et la dimension des vecteurs.
MANIFEST_PATH = BASE_DIR / "bootcamp_faqs_manifest.json"


# ============================================================
# 4. VÉRIFIER LA CONFIGURATION AVANT DE CONTINUER
# ============================================================

# Arrête le programme si la clé API n'a pas été configurée.
if not API_KEY or API_KEY in {
    "your-nvidia-api-key",
    "PASTE_YOUR_NVIDIA_KEY_HERE",
}:
    sys.exit("Erreur : configure NVIDIA_API_KEY dans le fichier .env.")

# Vérifie que les informations essentielles sont présentes.
if not BASE_URL or not EMBEDDING_MODEL:
    sys.exit("Erreur : BASE_URL ou EMBEDDING_MODEL manquant.")

# Vérifie que le fichier CSV existe.
if not CSV_PATH.exists():
    sys.exit(f"Erreur : fichier introuvable : {CSV_PATH}")


# ============================================================
# 5. CRÉER LES CLIENTS NVIDIA ET QDRANT
# ============================================================

# Client utilisé uniquement pour appeler l'API NVIDIA.
client_nvidia = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL,
    timeout=60.0,  # Attendre jusqu'à 60 secondes pour une réponse
    max_retries=2,  # Réessayer automatiquement en cas de certaines erreurs
)

# Client utilisé uniquement pour gérer la base vectorielle Qdrant.
# Le chemin correspond au dossier de stockage local.
client_qdrant = QdrantClient(path=str(QDRANT_PATH))


try:
    # ========================================================
    # 6. LIRE LE FICHIER CSV
    # ========================================================

    # Le CSV est mal formé (virgules en trop à la fin des lignes,
    # guillemets incohérents, ";" dans certaines réponses), donc
    # pd.read_csv ignore ou coupe des lignes. On lit chaque ligne
    # nous-mêmes : 1er champ = question, dernier = catégorie,
    # tout ce qui est entre les deux = réponse.
    rows = []
    lines = CSV_PATH.read_text(encoding="utf-8-sig").splitlines()
    for line in lines:
        # Supprimer les virgules finales et tous les guillemets.
        line = line.rstrip().rstrip(",").replace('"', "").strip()
        if not line:
            continue
        parts = line.split(";")
        if len(parts) < 3:
            raise ValueError(f"Ligne CSV invalide : {line}")
        rows.append([parts[0], ";".join(parts[1:-1]), parts[-1]])

    # La première ligne contient les noms des colonnes.
    header = [name.strip() for name in rows[0]]
    df = pd.DataFrame(rows[1:], columns=header)

    print("Colonnes :", df.columns.tolist())

    # Les trois colonnes obligatoires dans le fichier CSV.
    required_columns = ["question", "answer", "category"]

    # Chercher les colonnes qui n'existent pas dans le fichier.
    missing_columns = [
        column for column in required_columns if column not in df.columns
    ]

    # Si une colonne obligatoire manque, arrêter le programme.
    if missing_columns:
        raise ValueError(f"Colonnes manquantes dans le CSV : {missing_columns}")

    # Vérifier que le fichier contient au moins une ligne.
    if df.empty:
        raise ValueError("Le fichier CSV ne contient aucune FAQ.")

    print(f"Nombre de FAQ lues : {len(df)}")

    # ========================================================
    # 7. NETTOYER ET VALIDER LES DONNÉES
    # ========================================================

    # Convertir les colonnes en texte et supprimer les espaces
    # inutiles au début et à la fin des valeurs.
    for column in required_columns:
        df[column] = df[column].astype("string").str.strip()

    # Préparer un dictionnaire pour mémoriser les erreurs.
    invalid_values = {}

    # Vérifier chaque colonne obligatoire.
    for column in required_columns:
        # Une valeur est invalide si elle est absente ou vide.
        invalid_mask = df[column].isna() | df[column].eq("")

        # Si des valeurs invalides existent, mémoriser les lignes.
        if invalid_mask.any():
            # +2 car pandas commence à l'index 0 et le CSV
            # possède généralement une première ligne d'en-tête.
            invalid_values[column] = (df.index[invalid_mask] + 2).tolist()

    # Arrêter le programme si certaines données sont invalides.
    if invalid_values:
        raise ValueError(
            f"Valeurs manquantes ou vides dans les lignes CSV : {invalid_values}"
        )

    print("Vérification des données : OK")

    # ========================================================
    # 8. CRÉER UN IDENTIFIANT STABLE POUR CHAQUE FAQ
    # ========================================================

    # La première FAQ reçoit l'ID 1, la deuxième l'ID 2, etc.
    # Ces identifiants seront réutilisés lors de l'enregistrement.
    df["faq_id"] = df.index + 1

    # ========================================================
    # 9. COMBINER LA QUESTION ET LA RÉPONSE
    # ========================================================

    # On combine la question et la réponse dans un seul document.
    # Ce texte sera envoyé au modèle d'embedding.
    df["document"] = "Question: " + df["question"] + "\nAnswer: " + df["answer"]

    # Exemple de document obtenu :
    # Question: Comment apprendre Python ?
    # Answer: Il faut pratiquer régulièrement.

    # ========================================================
    # 10. TRANSFORMER LES DOCUMENTS EN EMBEDDINGS
    # ========================================================

    # Cette liste contiendra les vecteurs retournés par NVIDIA.
    vectors = []

    # Envoyer 16 documents par requête pour limiter la taille
    # de chaque appel à l'API.
    batch_size = 16

    # Parcourir les documents par groupes de 16.
    for start in range(0, len(df), batch_size):
        # Sélectionner le groupe de documents actuel.
        texts = df["document"].iloc[start : start + batch_size].tolist()

        # Demander à NVIDIA de transformer les textes en vecteurs.
        response = client_nvidia.embeddings.create(
            model=EMBEDDING_MODEL,
            input=texts,
            # Paramètres spécifiques à l'API NVIDIA :
            # passage : les textes sont des documents à rechercher.
            # END : tronquer la fin si le texte dépasse la limite.
            extra_body={
                "input_type": "passage",
                "truncate": "END",
            },
        )

        # Réorganiser les résultats selon l'index des textes
        # pour conserver le bon ordre entre FAQ et embeddings.
        ordered_embeddings = sorted(response.data, key=lambda item: item.index)

        # Vérifier que NVIDIA a retourné un vecteur par document.
        if len(ordered_embeddings) != len(texts):
            raise RuntimeError("Le nombre d'embeddings retournés est incorrect.")

        # Ajouter les vecteurs à notre liste.
        for item in ordered_embeddings:
            vectors.append(item.embedding)

        # Afficher la progression.
        print(f"Embeddings créés : {len(vectors)}/{len(df)}")

    # ========================================================
    # 11. DÉTECTER LA DIMENSION DES VECTEURS
    # ========================================================

    # La dimension est le nombre de valeurs contenues dans un vecteur.
    # On la détecte automatiquement au lieu de supposer qu'elle vaut 1536.
    vector_size = len(vectors[0])

    # Vérifier que les vecteurs ne sont pas vides et ont tous
    # exactement la même dimension.
    if vector_size == 0 or any(len(vector) != vector_size for vector in vectors):
        raise RuntimeError("Les dimensions des embeddings sont incohérentes.")

    print(f"Dimension détectée : {vector_size}")

    # ========================================================
    # 12. LIRE LE MANIFEST EXISTANT
    # ========================================================

    # Le manifest mémorise le modèle et la dimension utilisés
    # lors de la dernière ingestion.
    manifest = None

    # Vérifier si le fichier manifest existe.
    if MANIFEST_PATH.exists():
        try:
            # Lire le JSON et le convertir en dictionnaire Python.
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

        except (OSError, json.JSONDecodeError):
            # Si le fichier est illisible, on ne peut pas
            # vérifier correctement la configuration précédente.
            manifest = None

    # ========================================================
    # 13. VÉRIFIER LA COLLECTION QDRANT
    # ========================================================

    # Vérifier si la collection existe déjà.
    collection_exists = client_qdrant.collection_exists(COLLECTION_NAME)

    # Si la collection n'existe pas, il faut la créer.
    rebuild_collection = not collection_exists

    if collection_exists:
        # Récupérer les informations de la collection existante.
        collection_info = client_qdrant.get_collection(COLLECTION_NAME)

        # Lire la dimension configurée dans Qdrant.
        old_vector_size = collection_info.config.params.vectors.size

        # Reconstruire la collection si le modèle ou la dimension
        # a changé, ou si les informations précédentes sont inconnues.
        if (
            manifest is None
            or manifest.get("embedding_model") != EMBEDDING_MODEL
            or manifest.get("vector_size") != vector_size
            or old_vector_size != vector_size
        ):
            rebuild_collection = True

    # ========================================================
    # 14. CRÉER OU RECONSTRUIRE LA COLLECTION
    # ========================================================

    if rebuild_collection:
        # Si une ancienne collection existe, la supprimer avant
        # de la recréer avec la bonne dimension.
        # ATTENTION : supprimer une collection supprime ses points.
        if collection_exists:
            print(
                "Attention : la collection existante va être supprimée "
                "puis reconstruite."
            )

            client_qdrant.delete_collection(COLLECTION_NAME)

        # Créer une collection avec la dimension détectée.
        client_qdrant.create_collection(
            collection_name=COLLECTION_NAME,
            # COSINE mesure la similarité entre les vecteurs.
            vectors_config=models.VectorParams(
                size=vector_size,
                distance=models.Distance.COSINE,
            ),
        )

        print("Collection Qdrant créée.")

    else:
        print("Collection Qdrant existante : dimension compatible.")

    # ========================================================
    # 15. PRÉPARER LES POINTS À ENREGISTRER
    # ========================================================

    # Un point Qdrant contient :
    # - un identifiant ;
    # - un vecteur ;
    # - un payload avec les informations de la FAQ.
    points = []

    # Parcourir les lignes du CSV et leurs embeddings correspondants.
    for position, (_, row) in enumerate(df.iterrows()):
        # Construire un point Qdrant.
        point = models.PointStruct(
            # ID stable de la FAQ : 1, 2, 3, etc.
            id=int(row["faq_id"]),
            # Vecteur correspondant à cette FAQ.
            vector=vectors[position],
            # Informations textuelles conservées avec le vecteur.
            payload={
                "faq_id": int(row["faq_id"]),
                "question": str(row["question"]),
                "answer": str(row["answer"]),
                "category": str(row["category"]),
                "source_filename": CSV_PATH.name,
                "embedding_model": EMBEDDING_MODEL,
            },
        )

        # Ajouter le point à la liste.
        points.append(point)

    # ========================================================
    # 16. ENREGISTRER LES POINTS DANS QDRANT
    # ========================================================

    # Enregistrer les points par groupes pour limiter la taille
    # de chaque opération.
    for start in range(0, len(points), batch_size):
        # Sélectionner le groupe de points actuel.
        batch = points[start : start + batch_size]

        # Insérer ou mettre à jour les points.
        # wait=True attend que l'opération soit terminée.
        client_qdrant.upsert(
            collection_name=COLLECTION_NAME,
            points=batch,
            wait=True,
        )

    print("Enregistrement dans Qdrant terminé.")

    # ========================================================
    # 17. SAUVEGARDER LES INFORMATIONS DU MODÈLE
    # ========================================================

    # Construire les informations à mémoriser.
    manifest_data = {
        "embedding_model": EMBEDDING_MODEL,
        "vector_size": vector_size,
        "collection_name": COLLECTION_NAME,
    }

    # Enregistrer ces informations dans un fichier JSON.
    MANIFEST_PATH.write_text(
        json.dumps(
            manifest_data,
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )

    # ========================================================
    # 18. AFFICHER LE RÉSULTAT FINAL
    # ========================================================

    print("\n========== INGESTION TERMINÉE ==========")
    print(f"Nombre de FAQ : {len(points)}")
    print(f"Modèle : {EMBEDDING_MODEL}")
    print(f"Dimension des vecteurs : {vector_size}")
    print(f"Collection : {COLLECTION_NAME}")
    print(f"Stockage : {QDRANT_PATH}")
    print("========================================")


except Exception as exc:
    # Afficher le type et le message de l'erreur pour faciliter
    # le diagnostic si une étape échoue.
    print(f"Erreur : {type(exc).__name__}: {exc}")

    # Retourner un code d'erreur au système.
    sys.exit(1)

finally:
    # Fermer les clients pour libérer les ressources.
    client_qdrant.close()
    client_nvidia.close()
