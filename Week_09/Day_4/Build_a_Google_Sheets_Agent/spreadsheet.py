import os
from dotenv import load_dotenv
from google.oauth2.service_account import Credentials

load_dotenv()

creds = Credentials.from_service_account_file(
    os.getenv("GOOGLE_SERVICE_ACCOUNT_JSON", "service_account.json"),
    scopes=["https://www.googleapis.com/auth/spreadsheets"],
)

print("Share your spreadsheet with:", creds.service_account_email)
