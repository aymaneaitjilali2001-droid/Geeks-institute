import json
import os
import re

from dotenv import load_dotenv
from openai import OpenAI

from tools import (
    find_book,
    check_availability,
    find_book_tool,
    check_availability_tool,
)
from schemas import LibraryResponse


# 1. Configuration
load_dotenv()

BASE_URL = os.getenv("BASE_URL")
API_KEY = os.getenv("NVIDIA_API_KEY")
MODEL = os.getenv("MODEL")


class WorkflowError(Exception):
    """Erreur contrôlée dans le workflow."""


def create_client():
    """Créer le client seulement si la configuration est complète."""
    if not BASE_URL or not API_KEY or not MODEL:
        raise WorkflowError(
            "Configuration manquante : vérifie BASE_URL, "
            "NVIDIA_API_KEY et MODEL dans .env."
        )

    return OpenAI(
        base_url=BASE_URL,
        api_key=API_KEY,
        timeout=60.0,
        max_retries=0,
    )


# 2. Vérifier un appel d'outil
def get_single_tool_call(message, expected_name: str):
    calls = message.tool_calls or []

    if len(calls) != 1:
        raise WorkflowError(f"Expected exactly one tool call, received {len(calls)}.")

    call = calls[0]

    if call.type != "function" or call.function.name != expected_name:
        raise WorkflowError(f"Unexpected tool call. Expected {expected_name}.")

    try:
        arguments = json.loads(call.function.arguments)
    except (json.JSONDecodeError, TypeError):
        raise WorkflowError("Tool arguments are not valid JSON.")

    if not isinstance(arguments, dict):
        raise WorkflowError("Tool arguments must be a JSON object.")

    return call, arguments


# 3. Ajouter un appel d'outil à la conversation
def append_tool_call(messages, call):
    messages.append(
        {
            "role": "assistant",
            "content": None,
            "tool_calls": [
                {
                    "id": call.id,
                    "type": "function",
                    "function": {
                        "name": call.function.name,
                        "arguments": call.function.arguments,
                    },
                }
            ],
        }
    )


def append_tool_result(messages, call, result):
    messages.append(
        {
            "role": "tool",
            "tool_call_id": call.id,
            "content": json.dumps(result),
        }
    )


# 4. Créer une réponse d'erreur valide
def make_error_response(question: str) -> LibraryResponse:
    return LibraryResponse(
        book_title=question or "Unknown",
        book_id=None,
        status="error",
        message="The library request could not be completed.",
    )


# 5. Workflow principal
def answer_question(question: str) -> LibraryResponse:
    client = create_client()

    messages = [
        {
            "role": "system",
            "content": (
                "You are a library assistant. "
                "Use only the requested tool and its real results. "
                "Never invent book information or availability."
            ),
        },
        {"role": "user", "content": question},
    ]

    # Stage A : rechercher le livre
    print("Workflow: find_book")

    response = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        tools=[find_book_tool],
        tool_choice={
            "type": "function",
            "function": {"name": "find_book"},
        },
    )
    print("reponse", response)

    assistant_message = response.choices[0].message
    call, arguments = get_single_tool_call(assistant_message, "find_book")

    if set(arguments) != {"title"} or not isinstance(arguments["title"], str):
        raise WorkflowError("Invalid arguments for find_book.")

    append_tool_call(messages, call)

    tool_result = find_book(arguments["title"])
    append_tool_result(messages, call, tool_result)

    print("Executed: find_book")

    # Préparer les résultats attendus depuis les données réelles
    availability_result = None

    if not tool_result["found"]:
        expected_title = tool_result["title"]
        expected_book_id = None
        expected_status = "not_found"
        expected_copies = None

    else:
        expected_title = tool_result["title"]
        expected_book_id = tool_result["book_id"]

        # Stage B : vérifier la disponibilité
        print("Workflow: check_availability")

        response = client.chat.completions.create(
            model=MODEL,
            messages=messages
            + [
                {
                    "role": "system",
                    "content": (
                        "Stage B: You MUST call the function "
                        "check_availability now. "
                        "Use the book_id from the find_book tool result "
                        "in the conversation. "
                        "Do not ask questions. Do not return ordinary text."
                    ),
                }
            ],
            tools=[check_availability_tool],
            tool_choice={
                "type": "function",
                "function": {"name": "check_availability"},
            },
        )
        print("response", response)

        assistant_message = response.choices[0].message
        call, arguments = get_single_tool_call(assistant_message, "check_availability")

        if set(arguments) != {"book_id"} or not isinstance(arguments["book_id"], str):
            raise WorkflowError("Invalid arguments for check_availability.")

        if arguments["book_id"] != expected_book_id:
            raise WorkflowError("The requested book ID does not match the found book.")

        append_tool_call(messages, call)

        availability_result = check_availability(arguments["book_id"])

        if "error" in availability_result:
            raise WorkflowError("The book ID was not found during availability check.")

        copies = availability_result.get("available_copies")

        if not isinstance(copies, int) or isinstance(copies, bool) or copies < 0:
            raise WorkflowError("Invalid available_copies value.")

        append_tool_result(messages, call, availability_result)

        print("Executed: check_availability")

        expected_copies = copies
        expected_status = "available" if copies > 0 else "unavailable"

    # Stage C : requête finale séparée, sans outils
    print("Workflow: final_answer")

    final_messages = messages + [
        {
            "role": "system",
            "content": (
                "Produce the final library response using only the observed "
                "tool results. Return all required fields. Use the exact "
                "book title and ID from the tool results. If the book was "
                "not found, use status='not_found' and book_id=null. If it "
                "was found, use status='available' when copies are greater "
                "than zero, or 'unavailable' when copies equal zero. "
                "Mention the exact number of copies in the message. "
                "Do not invent information."
            ),
        }
    ]

    final_response = client.beta.chat.completions.parse(
        model=os.environ["MODEL"],
        messages=final_messages,
        response_format=LibraryResponse,
        max_tokens=2048,
    )

    message = final_response.choices[0].message

    if message.refusal:
        raise WorkflowError("The model declined to provide a final answer.")

    result = message.parsed

    if result is None:
        raise WorkflowError("The model returned no parsed final answer.")

    # Vérifier la signification, pas seulement la structure
    if result.book_title != expected_title:
        raise WorkflowError("The final book title does not match.")

    if result.book_id != expected_book_id:
        raise WorkflowError("The final book ID does not match.")

    if result.status != expected_status:
        raise WorkflowError("The final status contradicts the tool results.")

    if expected_copies is not None:
        count_pattern = rf"(?<!\d){expected_copies}(?!\d)"

        if not re.search(count_pattern, result.message):
            raise WorkflowError(
                "The final message does not mention the exact copy count."
            )

    print("Workflow: final answer validated")
    return result


# 6. Entrée du programme
if __name__ == "__main__":
    question = input("Ask a question about a book: ").strip()

    if not question:
        print("Please enter a question.")
    else:
        try:
            result = answer_question(question)

        except Exception as exc:
            # La réponse d'erreur reste valide même si l'API échoue.
            print(f"Request failed: {type(exc).__name__}: {exc}")
            result = make_error_response(question)

        print("\nFinal answer:")
        print(result.model_dump_json(indent=2))
