from importlib.metadata import version
from qdrant_client import QdrantClient

print("Module Qdrant installé correctement.")
print("Version :", version("qdrant-client"))

client = QdrantClient(":memory:")
print("Client Qdrant initialisé correctement.")
