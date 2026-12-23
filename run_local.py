#!/usr/bin/env python3
"""Serve EmpowerHub locally and proxy chat requests to OpenAI."""

from __future__ import annotations

import getpass
import json
import os
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Callable
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 8000
SYSTEM_PROMPT = (
    "You are the Empower Hub AI Career Advisor, a friendly and encouraging "
    "assistant on a website that helps students and job seekers in Pakistan "
    "learn, grow and earn. Help with career choices, study options, skills, "
    "CV writing, job searches and interview preparation. Be warm, concise, "
    "practical and structured. Ask one or two follow-up questions when needed, "
    "and finish with a useful next step. Reply in the user's language. If the "
    "requested language is Urdu, use clear, simple Urdu. Be honest: do not "
    "promise jobs or guarantee results, and do not invent salaries, vacancies, "
    "deadlines or institution names. Never ask for passwords, identity card "
    "numbers or bank details. For urgent distress, respond kindly and "
    "recommend contacting someone trusted or a qualified professional."
)


class ChatError(Exception):
    def __init__(self, status: int, message: str, code: str | None = None) -> None:
        super().__init__(message)
        self.status = status
        self.code = code


def _validated_messages(body: Any) -> tuple[list[dict[str, str]], str]:
    if not isinstance(body, dict):
        raise ChatError(400, "Request body must be a JSON object")
    messages = body.get("messages")
    if not isinstance(messages, list) or not 1 <= len(messages) <= 20:
        raise ChatError(400, "Please provide between 1 and 20 chat messages")

    conversation: list[dict[str, str]] = []
    total_chars = 0
    for message in messages:
        if not isinstance(message, dict):
            raise ChatError(400, "A chat message is invalid or too long")
        role = message.get("role")
        content = message.get("content")
        if (
            role not in ("user", "assistant")
            or not isinstance(content, str)
            or not content.strip()
            or len(content) > 6000
        ):
            raise ChatError(400, "A chat message is invalid or too long")
        total_chars += len(content)
        conversation.append({"role": role, "content": content})

    if total_chars > 30000 or conversation[0]["role"] != "user":
        raise ChatError(400, "The chat history is too long or invalid")
    language = "Urdu" if body.get("lang") == "ur" else "English"
    return conversation, language


def _openai_reply(
    api_key: str,
    conversation: list[dict[str, str]],
    language: str,
    opener: Callable[..., Any] = urlopen,
) -> str:
    payload = {
        "model": "gpt-4o-mini",
        "messages": [
            {"role": "system", "content": f"{SYSTEM_PROMPT} The interface language is {language}."},
            *conversation,
        ],
        "max_tokens": 700,
        "temperature": 0.7,
    }
    request = Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with opener(request, timeout=35) as response:
            data = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        print(f"OpenAI API request failed with status {error.code}")
        code = {
            401: "OPENAI_AUTH_FAILED",
            403: "OPENAI_PERMISSION_DENIED",
        }.get(error.code)
        raise ChatError(502, "AI provider request failed", code) from error
    except (URLError, TimeoutError, OSError) as error:
        print(f"Unable to reach OpenAI API: {error}")
        raise ChatError(502, "Unable to reach AI provider") from error
    except (UnicodeDecodeError, json.JSONDecodeError) as error:
        print("OpenAI API returned an invalid response")
        raise ChatError(502, "AI provider returned an invalid response") from error

    choices = data.get("choices") if isinstance(data, dict) else None
    message = choices[0].get("message") if isinstance(choices, list) and choices else None
    reply = message.get("content") if isinstance(message, dict) else None
    if not isinstance(reply, str) or not reply.strip():
        print("OpenAI API returned an empty reply")
        raise ChatError(502, "AI provider returned an empty reply")
    return reply.strip()


def handle_chat(body: Any, api_key: str) -> dict[str, str]:
    if not api_key:
        raise ChatError(503, "AI service is not configured")
    conversation, language = _validated_messages(body)
    return {"reply": _openai_reply(api_key, conversation, language)}


class EmpowerHubHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _send_json(self, status: int, body: dict[str, str]) -> None:
        data = json.dumps(body).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        if self.path.rstrip("/") == "/api/chat":
            self.send_response(405)
            self.send_header("Allow", "POST")
            data = json.dumps({"error": "Method not allowed"}).encode("utf-8")
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return
        super().do_GET()

    def do_POST(self) -> None:
        if self.path.rstrip("/") != "/api/chat":
            self._send_json(404, {"error": "Not found"})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "Invalid content length"})
            return
        if content_length <= 0 or content_length > 150_000:
            self._send_json(413, {"error": "Request body is empty or too large"})
            return

        try:
            body = json.loads(self.rfile.read(content_length).decode("utf-8"))
            result = handle_chat(body, os.environ.get("OPENAI_API_KEY", ""))
        except UnicodeDecodeError:
            self._send_json(400, {"error": "Request body must be UTF-8 JSON"})
            return
        except json.JSONDecodeError:
            self._send_json(400, {"error": "Invalid JSON body"})
            return
        except ChatError as error:
            response = {"error": str(error)}
            if error.code:
                response["code"] = error.code
            self._send_json(error.status, response)
            return

        self._send_json(200, result)

    def log_message(self, format_string: str, *args: Any) -> None:
        print(f"{self.client_address[0]} - {format_string % args}")


def main() -> None:
    api_key = os.environ.get("OPENAI_API_KEY", "").strip()
    if not api_key:
        try:
            api_key = getpass.getpass("Enter your OpenAI API key (not saved): ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nStartup cancelled.")
            return
        if not api_key:
            print("An OpenAI API key is required to use the AI chat.")
            return
        os.environ["OPENAI_API_KEY"] = api_key

    server = ThreadingHTTPServer((HOST, PORT), EmpowerHubHandler)
    url = f"http://{HOST}:{PORT}/"
    print(f"EmpowerHub is running at {url}")
    print("Keep this terminal open while using the site. Press Ctrl+C to stop.")
    if os.environ.get("EMPOWERHUB_NO_BROWSER") != "1":
        threading.Timer(1, webbrowser.open, args=(url,)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping EmpowerHub...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
