import json
from pathlib import Path


BOOKS_FILE = Path(__file__).with_name("books.json")


def find_book(title: str) -> dict:
    """Find a book by exact title, ignoring case and surrounding whitespace."""
    normalized_title = title.strip().casefold()

    with BOOKS_FILE.open("r", encoding="utf-8") as file:
        books = json.load(file)

    for book in books:
        if book["title"].strip().casefold() == normalized_title:
            return {
                "found": True,
                "book_id": book["book_id"],
                "title": book["title"],
            }

    return {
        "found": False,
        "book_id": None,
        "title": title.strip(),
    }


def check_availability(book_id: str) -> dict:
    """Return the number of available copies for a book ID."""
    with BOOKS_FILE.open("r", encoding="utf-8") as file:
        books = json.load(file)

    for book in books:
        if str(book["book_id"]).strip().casefold() == book_id.strip().casefold():
            return {
                "book_id": book_id.strip(),
                "available_copies": book["available_copies"],
            }

    return {
        "error": "book_not_found",
        "book_id": book_id.strip(),
        "message": "No book exists with this ID.",
    }


find_book_tool = {
    "type": "function",
    "function": {
        "name": "find_book",
        "description": "Find a library book using its title.",
        "parameters": {
            "type": "object",
            "properties": {"title": {"type": "string"}},
            "required": ["title"],
            "additionalProperties": False,
        },
    },
}

check_availability_tool = {
    "type": "function",
    "function": {
        "name": "check_availability",
        "description": "Check available copies using a book ID.",
        "parameters": {
            "type": "object",
            "properties": {"book_id": {"type": "string"}},
            "required": ["book_id"],
            "additionalProperties": False,
        },
    },
}
