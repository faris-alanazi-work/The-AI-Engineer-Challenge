# 🌿 Mindful Coach — Front End

A clean **Next.js** chat interface for the supportive-mental-coach FastAPI backend in [`../api/index.py`](../api/index.py). Type a message, it's sent to the backend, the backend asks OpenAI, and the reply streams back into a friendly chat bubble. 💬

> ℹ️ **Where does the code live?** The Next.js app sits at the **repository root** (`app/`, `package.json`, `next.config.mjs`), *not* inside this `frontend/` folder. That's intentional: keeping the UI at the root lets Vercel deploy the Next.js front end **and** the Python `/api` backend together as a **single project with one URL** — so in production the browser just calls `/api/chat` on the same domain (no CORS, no second deployment). This file is the front-end's documentation.

## 🧰 What you need

- **Node.js 20+** and **npm** (check: `node --version`)
- **uv** for the Python backend (check: `uv --version`)
- An **OpenAI API key** in a `.env` file at the repo root: `OPENAI_API_KEY=sk-...`

## ▶️ Running it locally (two terminals)

The app has two halves that run side by side in development.

**Terminal 1 — Backend (FastAPI on port 8000):**

```bash
# from the repo root
uv sync                                   # one-time: creates .venv + installs deps
uv run uvicorn api.index:app --reload     # serves http://localhost:8000
```

**Terminal 2 — Frontend (Next.js on port 3000):**

```bash
# from the repo root
npm install        # one-time: installs Next.js + React
npm run dev        # serves http://localhost:3000
```

Then open **http://localhost:3000** and start chatting. 🎉

> The file `.env.local` at the repo root sets `NEXT_PUBLIC_API_BASE=http://localhost:8000`, which tells the dev UI where to find the local backend. In production this is left unset, so the UI calls `/api/chat` on its own domain.

## 🏗️ Production build (optional sanity check)

```bash
npm run build      # compiles & type-checks the Next.js app
npm run start      # serves the optimized build on http://localhost:3000
```

## 🚀 Deploying

Deployment is handled at the repo root via [`vercel.json`](../vercel.json), which routes `/api/*` to the Python function and everything else to Next.js. From the repo root, run `vercel` and set the `OPENAI_API_KEY` environment variable in the Vercel project. See the main [README](../README.md) for the full deploy walkthrough.

## 📁 Key files

| File | Purpose |
| ---- | ------- |
| [`../app/page.tsx`](../app/page.tsx) | The chat UI (messages, input box, send logic, calls `/api/chat`) |
| [`../app/layout.tsx`](../app/layout.tsx) | Root HTML layout + page metadata |
| [`../app/globals.css`](../app/globals.css) | All styling (calming teal theme, chat bubbles, typing indicator) |
| [`../api/index.py`](../api/index.py) | The FastAPI backend this UI talks to |
| [`../vercel.json`](../vercel.json) | Routes `/api/*` → Python, the rest → Next.js |
