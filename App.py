```python
from flask import Flask, request, jsonify, send_from_directory
from dotenv import load_dotenv
from openai import OpenAI
import os

# Load environment variables
load_dotenv()

app = Flask(__name__, static_folder=".")

# OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


# ==============================
# HOME PAGE
# ==============================

@app.route("/")
def home():
    return send_from_directory(".", "index.html")


# ==============================
# CHAT API
# ==============================

@app.route("/api/chat", methods=["POST"])
def chat():

    try:
        data = request.get_json()

        user_message = data.get("message", "").strip()

        if not user_message:
            return jsonify({
                "error": "Please enter a question."
            }), 400


        # Send question to OpenAI
        response = client.responses.create(
            model="gpt-6-luna",
            instructions="""
You are AskAI, a helpful AI assistant.

Answer the user's questions clearly and accurately.

Rules:
- Explain difficult topics in simple language.
- For study questions, give step-by-step explanations.
- For coding questions, provide correct code and explain it.
- For maths questions, show the calculation steps.
- If the user asks for writing help, provide polished text.
- If you are unsure about something, clearly say so.
- Keep answers useful and easy to understand.
""",
            input=user_message
        )


        answer = response.output_text


        return jsonify({
            "answer": answer
        })


    except Exception as error:

        print("ERROR:", error)

        return jsonify({
            "error": "Something went wrong. Please check your API key and try again."
        }), 500


# ==============================
# RUN SERVER
# ==============================

if __name__ == "__main__":
    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )

