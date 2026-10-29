import os

import dotenv
from flask import jsonify, request
from openai import OpenAI

from search import search

dotenv.load_dotenv()

# Nombre maximum de messages gardés par utilisateur (questions + réponses).
MAX_HISTORY = 10

SYSTEM_PROMPT = (
    "You are a friendly assistant for the book 'Introduction to Agents'. "
    "Each user message comes with passages retrieved from the book. "
    "For questions about AI agents or the book, answer from those passages "
    "and cite the pages, like (p. 12). If the passages do not contain the answer, "
    "say you don't know instead of inventing. "
    "For normal conversation (greetings, the user's name, what they said before), "
    "ignore the passages and answer naturally using the conversation history."
)


# Même fournisseur que embed.py et search.py : NVIDIA.
client = OpenAI(
    api_key=os.getenv("NVIDIA_API_KEY", "").strip(),
    base_url=os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1").strip(),
)


class AgentController:
    def __init__(self):
        self.model = os.getenv("MODEL", "").strip()
        # Historique de CET utilisateur seulement (sans le prompt système).
        self.messages = []

    def generate_answer(self, query):
        # 1. Retrieval : chercher les passages du livre.
        results = search(query)
        context = "\n\n".join(f"[pages {r['pages']}] {r['text']}" for r in results)

        # 2. Generation : prompt système + historique + question avec contexte.
        messages = (
            [{"role": "system", "content": SYSTEM_PROMPT}]
            + self.messages
            + [{"role": "user", "content": f"Context:\n{context}\n\nQuestion: {query}"}]
        )
        response = client.chat.completions.create(model=self.model, messages=messages)
        answer = response.choices[0].message.content or ""

        # 3. On garde la question SANS le contexte, pour ne pas gonfler l'historique.
        self.messages += [
            {"role": "user", "content": query},
            {"role": "assistant", "content": answer},
        ]
        self.messages = self.messages[-MAX_HISTORY:]

        pages = sorted({page for r in results for page in r["pages"]})
        return answer, pages


# Une conversation par utilisateur : { "alice": AgentController, "bob": ... }
agents = {}


def get_agent(user):
    if user not in agents:
        agents[user] = AgentController()
    return agents[user]


def generate_answer_controller():
    body = request.get_json(silent=True) or {}
    query = body.get("query")
    user = body.get("user")

    if not isinstance(query, str) or not query.strip():
        return jsonify({"error": "A query is required."}), 400
    if not isinstance(user, str) or not user.strip():
        return jsonify({"error": "A user name is required."}), 400

    try:
        answer, pages = get_agent(user.strip().lower()).generate_answer(query.strip())
        return jsonify(
            {
                "message": "Answer generated successfully",
                "answer": answer,
                "pages": pages,
            }
        ), 200
    except Exception as e:
        print(f"Chat error: {e}")
        return jsonify({"error": "The assistant could not generate a response."}), 502
