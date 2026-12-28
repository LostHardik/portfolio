# Hardik Saraf — Portfolio (React + Vite + Express RAG)

A full-stack portfolio built with **React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide React**, and an **Express RAG AI backend** ready for one-click **Vercel** deployment.

## Structure

```
src/
  components/layout, ui    shared pieces (navbar, footer, icons)
  features/<name>/         hero, playground, toolkit, projects, journey, contact, agent
  data/portfolio.ts        your content: edit this to update the site
server/
  server.js, app.js        entry point and Express setup
  api/  middleware/        routes, security, rate limit
  lib/llm/  rag/  data/    AI providers, retrieval, agent knowledge
api/index.js               Vercel function
```

## Local Development

```bash
npm install

# Terminal 1: Start Express RAG API on http://127.0.0.1:3000
npm run dev:server

# Terminal 2: Start Vite dev server on http://localhost:5173 (proxies /api to :3000)
npm run dev
```

Copy `server/.env.example` to `server/.env` if you want to test with a real `GEMINI_API_KEY` or `OPENAI_API_KEY`.

## Deploy on Vercel

1. Push this folder to a **GitHub** repository.
2. Import the repository on **vercel.com** (Vercel auto-detects Vite + `vercel.json` + `/api/index.js`).
3. *(Optional)* In **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` (recommended free tier) or `OPENAI_API_KEY`
   - `LLM_PROVIDER=auto`
4. Click **Deploy** — both your React portfolio and `/api/chat/stream` AI backend go live under one HTTPS URL!
