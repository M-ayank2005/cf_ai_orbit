# Orbit AI 🪐

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![React Vite](https://img.shields.io/badge/React-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Orbit** is a futuristic, ultra-fast AI productivity and developer assistant built entirely on Cloudflare's Edge Network for the **Cloudflare SDE Internship Assignment**.

Orbit brings together the feel of Vercel, Linear, and Perplexity into one seamless interface. It leverages Llama 3.3 70B Instruct running on Workers AI to provide an agentic experience with memory, tool calling, and real-time streaming.

## 🌟 Features

- **Blazing Fast UI**: Built with React, Vite, TailwindCSS, and Framer Motion for a 60fps glassmorphism aesthetic.
- **Edge Intelligence**: Powered by Cloudflare Workers AI using the `Llama 3.3 70B Instruct` model.
- **Persistent Memory**: Uses Cloudflare D1 and Durable Objects to maintain conversation state and remember user preferences.
- **Agentic Tools**: Equipped with tools to analyze code, fetch live weather, get current time, and summarize webpages.
- **Real-time Streaming**: Sub-millisecond latency websocket streaming directly from the edge.

## 🏗️ Architecture

Orbit uses a clean monorepo architecture:

```text
cf_ai_orbit/
├── apps/
│   ├── web/        (Vite + React + Tailwind + Zustand frontend)
│   └── worker/     (Hono + Durable Objects + D1 + Vectorize backend)
├── packages/
│   ├── ui/         (Shared UI utilities)
│   ├── shared/     (Shared TypeScript types and interfaces)
│   └── ai/         (Prompts, System Instructions, Tool definitions)
├── README.md
├── PROMPTS.md
└── package.json
```

### Cloudflare Services Used:
1. **Workers**: Serves the Hono API backend and websocket upgrade handlers.
2. **Durable Objects**: Coordinates multi-step AI tool executions and manages WebSocket state for individual chat sessions.
3. **Workers AI**: Executes inference requests against `Llama 3.3 70B Instruct`.
4. **D1 Database**: Relational storage for chat history and session management.
5. **Vectorize**: High-performance vector database for Semantic Search and RAG (Retrieval Augmented Generation) over past memories.
6. **Pages**: Hosts the static Vite frontend.

## 🚀 Local Setup

### Prerequisites
- Node.js (v20+)
- Wrangler CLI installed (`npm i -g wrangler`)
- A Cloudflare account

### Installation

1. Clone the repository and install dependencies:
   ```bash
   git clone <repo-url> cf_ai_orbit
   cd cf_ai_orbit
   npm install
   ```

2. Start the local frontend development server:
   ```bash
   cd apps/web
   npm run dev
   ```

3. Start the local worker:
   ```bash
   cd apps/worker
   npm run dev
   ```

*(Note: Ensure you have initialized your local D1 database by running `npx wrangler d1 execute orbit_db --local --file=./schema.sql` inside the `worker` directory).*

## ☁️ Deployment Instructions

To deploy to Cloudflare:

1. **Create the D1 Database**:
   ```bash
   npx wrangler d1 create orbit_db
   ```
   Update the `database_id` in `apps/worker/wrangler.toml` with the output ID.

2. **Create the Vectorize Index**:
   ```bash
   npx wrangler vectorize create orbit_index --dimensions=1024 --metric=cosine
   ```

3. **Deploy the Worker Backend**:
   ```bash
   cd apps/worker
   npm run deploy
   ```

4. **Deploy the Frontend to Pages**:
   ```bash
   cd apps/web
   npm run build
   npx wrangler pages deploy dist --project-name=cf-ai-orbit-web
   ```

## 📸 Screenshots

*(Placeholders for actual deployed application screenshots)*
- **Landing Page**: Modern glassmorphism hero section.
- **Dashboard**: Chat interface with syntax highlighted code blocks and tool execution indicators.

## 📄 Prompts

All system and tool prompts are documented in [PROMPTS.md](./PROMPTS.md).

## 🔮 Future Improvements

- Add OAuth Github/Google login using Cloudflare Access.
- Implement an AI-generated tasks timeline dashboard.
- Support file uploads using Cloudflare R2 for deeper code analysis.
