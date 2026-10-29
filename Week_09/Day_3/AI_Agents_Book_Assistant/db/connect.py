from mongoengine import connect
from dotenv import load_dotenv
import os

load_dotenv()


def connect_db():
    try:
        connect(
            db=os.getenv("MONGODB_DB"),
            host=os.getenv("MONGODB_URI"),
        )

        print("Connected to the database successfully 📟📟")
    except Exception as e:
        print(f"Error connecting to the database 📍📍: {e}")
