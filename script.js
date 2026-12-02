/* =========================================
   ASKAI - FRONTEND JAVASCRIPT
========================================= */

const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatContainer = document.getElementById("chatContainer");
const welcomeScreen = document.getElementById("welcomeScreen");

const newChatBtn = document.getElementById("newChatBtn");
const themeBtn = document.getElementById("themeBtn");

const attachBtn = document.getElementById("attachBtn");
const fileInput = document.getElementById("fileInput");

const micBtn = document.getElementById("micBtn");

let selectedFile = null;


/* =========================================
   SEND MESSAGE
========================================= */

async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "" && !selectedFile) {
        return;
    }

    if (welcomeScreen) {
        welcomeScreen.style.display = "none";
    }

    if (message !== "") {
        addMessage(message, "user");
    }

    if (selectedFile) {
        addMessage(
            📎 File attached: ${selectedFile.name},
            "user"
        );

        selectedFile = null;

        if (fileInput) {
            fileInput.value = "";
        }
    }

    userInput.value = "";
    autoResize();

    showTyping();

    try {

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        removeTyping();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        addMessage(data.answer, "ai");

    } catch (error) {

        removeTyping();

        console.error("Chat Error:", error);

        addMessage(
            "❌ Sorry, AI se response nahi aa raha.\n\n" +
            "Please check that the Flask server is running.",
            "ai"
        );
    }
}


/* =========================================
   ADD MESSAGE
========================================= */

function addMessage(text, type) {

    const wrapper = document.createElement("div");

    wrapper.className =
        type === "user"
            ? "message-wrapper user"
            : "message-wrapper";

    const message = document.createElement("div");

    message.className =
        type === "user"
            ? "message user-message"
            : "message ai-message";

    message.textContent = text;

    wrapper.appendChild(message);

    chatContainer.appendChild(wrapper);

    scrollToBottom();
}


/* =========================================
   TYPING ANIMATION
========================================= */

function showTyping() {

    const wrapper = document.createElement("div");

    wrapper.className = "message-wrapper";
    wrapper.id = "typingMessage";

    const message = document.createElement("div");

    message.className = "message ai-message";

    message.innerHTML = `
        <div class="typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    wrapper.appendChild(message);

    chatContainer.appendChild(wrapper);

    scrollToBottom();
}


function removeTyping() {

    const typingMessage =
        document.getElementById("typingMessage");

    if (typingMessage) {
        typingMessage.remove();
    }
}


/* =========================================
   ENTER KEY
========================================= */

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendMessage();
    }
});


/* ==================…