import os
from dotenv import load_dotenv
from google.oauth2.service_account import Credentials
from googleapiclient.discovery import build

load_dotenv()

SCOPES = ["https://www.googleapis.com/auth/spreadsheets"]

credentials = Credentials.from_service_account_file(
    "service_account.json", scopes=SCOPES
)

service = build("sheets", "v4", credentials=credentials)

spreadsheet_id = os.getenv("GOOGLE_SHEET_ID")

result = service.spreadsheets().get(spreadsheetId=spreadsheet_id).execute()

print("Connexion réussie !")
print("Nom du fichier :", result["properties"]["title"])
