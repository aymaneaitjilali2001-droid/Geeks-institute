// app.js
//
// Ce fichier gère uniquement l'interface.
// La clé NVIDIA, l'URI MongoDB, le prompt système, les outils
// et la base de données restent côté serveur (Flask).
//
// Contrat attendu avec Flask :
//   POST /api/chat         { "message": "..." }
//                          -> { "ok": true, "answer": "...", "sources": [...] }
//   POST /api/new-session  -> { "ok": true }
// En cas d'erreur, Flask renvoie un code HTTP d'erreur
// et { "ok": false, "error": "code", "message": "..." }.

// ============================================================
// 1. ÉLÉMENTS DE LA PAGE
// ============================================================

const conversation = document.getElementById("conversation");
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const newConversationButton = document.getElementById("new-conversation");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

const WELCOME_MESSAGE =
    "Bonjour ! Je suis l'assistant du bootcamp. " +
    "Comment puis-je t'aider aujourd'hui ?";

// Délai maximum d'attente d'une réponse du serveur.
const REQUEST_TIMEOUT_MS = 60000;

let isBusy = false;

// ============================================================
// 2. AFFICHAGE DES MESSAGES
// ============================================================

// role : "visitor" ou "assistant".
// Le texte est TOUJOURS inséré avec textContent, jamais innerHTML :
// une réponse du modèle contenant du HTML s'affiche comme du texte.
function addMessage(role, text, sources = []) {
    const message = document.createElement("div");
    message.className = `message message-${role}`;

    const author = document.createElement("span");
    author.className = "message-author";
    author.textContent = role === "visitor" ? "Toi" : "Assistant";

    const body = document.createElement("span");
    body.textContent = String(text);

    message.append(author, body);

    // Sources FAQ citées, affichées elles aussi avec textContent.
    if (Array.isArray(sources) && sources.length > 0) {
        const list = document.createElement("ul");
        list.className = "message-sources";
        list.setAttribute("aria-label", "Sources");

        for (const source of sources) {
            const item = document.createElement("li");
            item.textContent = `FAQ ${source.faq_id} · ${source.question}`;
            list.appendChild(item);
        }

        message.appendChild(list);
    }

    conversation.appendChild(message);

    // Faire défiler jusqu'au dernier message.
    conversation.scrollTop = conversation.scrollHeight;
}

function showError(text) {
    errorBox.textContent = text;
    errorBox.hidden = false;
}

function hideError() {
    errorBox.textContent = "";
    errorBox.hidden = true;
}

function setBusy(busy) {
    isBusy = busy;
    loading.hidden = !busy;
    sendButton.disabled = busy;
    newConversationButton.disabled = busy;
    conversation.setAttribute("aria-busy", String(busy));
}

// Ajuster la hauteur de la zone de saisie à son contenu.
function resizeInput() {
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
}

// ============================================================
// 3. COMMUNICATION AVEC FLASK
// ============================================================

async function postJson(url, payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload ?? {}),
            signal: controller.signal,
        });

        let data = null;
        try {
            data = await response.json();
        } catch {
            // Réponse non JSON : on gère l'erreur plus bas.
        }

        if (!response.ok) {
            const serverMessage =
                data && typeof data.message === "string" ? data.message : null;
            throw new Error(
                serverMessage || `Le serveur a répondu avec l'erreur ${response.status}.`
            );
        }

        return data;
    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error("Le serveur met trop de temps à répondre. Réessaie.");
        }
        if (error instanceof TypeError) {
            throw new Error("Impossible de contacter le serveur. Vérifie ta connexion.");
        }
        throw error;
    } finally {
        clearTimeout(timer);
    }
}

async function sendMessage() {
    const text = input.value.trim();

    if (!text || isBusy) {
        return;
    }

    hideError();
    addMessage("visitor", text);
    input.value = "";
    resizeInput();
    setBusy(true);

    try {
        const data = await postJson("/api/chat", { message: text });

        if (!data || data.ok !== true || typeof data.answer !== "string") {
            throw new Error("La réponse du serveur est invalide.");
        }

        addMessage("assistant", data.answer, data.sources);
    } catch (error) {
        showError(error.message);
        // Remettre le texte pour que le visiteur puisse réessayer.
        input.value = text;
        resizeInput();
    } finally {
        setBusy(false);
        input.focus();
    }
}

async function startNewConversation() {
    if (isBusy) {
        return;
    }

    hideError();
    setBusy(true);

    try {
        await postJson("/api/new-session");
        conversation.replaceChildren();
        addMessage("assistant", WELCOME_MESSAGE);
        input.value = "";
        resizeInput();
    } catch (error) {
        showError(error.message);
    } finally {
        setBusy(false);
        input.focus();
    }
}

// ============================================================
// 4. ÉVÉNEMENTS
// ============================================================

form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage();
});

// Entrée envoie le message, Maj+Entrée ajoute une nouvelle ligne.
// isComposing évite d'envoyer pendant une saisie IME.
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        sendMessage();
    }
});

input.addEventListener("input", resizeInput);

newConversationButton.addEventListener("click", startNewConversation);

// Message d'accueil au chargement de la page.
addMessage("assistant", WELCOME_MESSAGE);
input.focus();
