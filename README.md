# EmpowerHub

EmpowerHub is a bilingual (English & Urdu) career guidance, CV builder, and opportunity guide for students and job seekers in Pakistan, featuring an AI Career Advisor chatbot powered by a Node.js + Express backend.

## Prerequisites

- **Node.js 18+** (includes `npm` and built-in `fetch`)

## Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```
   *(On Windows PowerShell, if `npm` reports a script execution policy error, use Command Prompt or run `npm.cmd install` / `npm.cmd start`.)*

2. **Create your `.env` file from `.env.example`:**
   ```bash
   copy .env.example .env
   ```
   *(On macOS/Linux: `cp .env.example .env`)*

3. **Add your API key in `.env`:**
   - Never put API keys inside frontend JavaScript or HTML files.
   - To use **Google Gemini** (default):
     ```env
     AI_PROVIDER=gemini
     GEMINI_API_KEY=your-real-gemini-key
     GEMINI_MODEL=gemini-2.5-flash
     ```
   - To switch to **OpenAI**:
     ```env
     AI_PROVIDER=openai
     OPENAI_API_KEY=your-real-openai-key
     OPENAI_MODEL=gpt-4o-mini
     ```
   - Or set `AI_PROVIDER=auto` to automatically use whichever key is configured (`GEMINI_API_KEY` first, then `OPENAI_API_KEY`).

## Running the Project

Start the Express backend (which also serves the frontend pages on the same origin):

```bash
npm start
```

For auto-reload while developing:

```bash
npm run dev
```

Then open your browser at:

- **Website & Chatbot:** [http://127.0.0.1:3000](http://127.0.0.1:3000)
- **Backend Health Check:** [http://127.0.0.1:3000/api/health](http://127.0.0.1:3000/api/health)

> **Note:** If you preview the HTML pages from another local server (e.g., VS Code Live Server on `http://127.0.0.1:5500`), keep the Express server running on port `3000`. CORS is enabled for localhost origins and `chatbot.js` automatically falls back to `http://127.0.0.1:3000/api/chat`.

## API Endpoints

- `GET /api/health` — Returns `{ ok, configured, provider, model }` without exposing any API key.
- `POST /api/chat` — Accepts `{ messages: [{ role: "user" | "assistant", content: "..." }], lang: "en" | "ur" }` and returns `{ reply, provider, model }`.

## Running Tests

Node.js backend & integration tests:
```bash
npm test
```

Legacy Python local-server tests (if using `run_local.py`):
```bash
py -3 -m unittest discover -s tests
```
