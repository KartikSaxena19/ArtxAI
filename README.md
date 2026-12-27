# ArtxAI — Multi-Agent AI Chat & Search Platform

ArtxAI is a microservices-based full-stack AI chat and agent platform built on the **MERN stack** with **LangChain / LangGraph**, **Redis**, **Redux Toolkit**, and **Firebase Google Sign-In**. Users can chat with LLMs, trigger real-time web searches via Tavily, persist conversations and messages, and route tasks through a LangGraph multi-agent workflow.

> **Current Status:** Chat, Firebase Google Sign-In, conversation/message persistence, Redis state/caching, Search-to-Chat and Coding routing are active; Image, PPT, and PDF agents are represented in the target graph architecture below and are UNDER DEVELOPMENT !!.

---

## Architecture & Diagrams

### 1. System & Microservices Architecture
<div >
System Flow
<img src="./Flow.png" alt="System Flow" width="100%" />
Multi-Agent Graph
<img src="./Agents.png" alt="Multi-Agent Graph" width="100%" />

Redux Architecture
<img src="./Redux.png" alt="Redux Architecture" width="100%" />
</div>

## Demo Video
[Watch the ArtxAI working](https://www.loom.com/share/fb795ee1766f4280ac919c57feafafb0)

## Key Features

- **Firebase Google Authentication:** Sign in / log in via Firebase Auth on the frontend and sync session/user state through the gateway and `auth` service.
- **Multi-Agent Orchestration (LangGraph):** Intent routing from `Router Agent` into `Search Agent` (Tavily), `Chat Agent` and `Coding Agent`, with room for `Image`, `PPT`, and `PDF` agents.
- **LLM Flexibility:** Lazy-initialized model clients supporting Groq (`openai/gpt-oss-120b`) and OpenRouter (`nvidia/nemotron-3.5-super-vl:free`).
- **Microservices Separation:** Independent Express services behind an HTTP proxy gateway (`8000`), keeping `auth` (`8001`), `chat` (`8002`), and `agent` (`8003`) isolated.
- **State & Caching:** Redis for state/session/caching alongside MongoDB Atlas databases per domain (`/auth`, `/chat`, `/agent`).
- **Frontend State Management:** Redux Toolkit slices for current user, active conversations, and messages.

## Environment Variables


### `frontend/.env`
```dotenv
VITE_FIREBASE_API_KEY=""
VITE_SERVER_URL="http://localhost:8000"
```

### `backend/gateway/.env`
```dotenv
PORT=8000
AUTH_SERVICE="http://localhost:8001"
CHAT_SERVICE="http://localhost:8002"
AGENT_SERVICE="http://localhost:8003"
FRONTEND_URL="http://localhost:5173"
REDIS_URL="redis://localhost:6379"
```

### `backend/services/auth/.env`
```dotenv
PORT=8001
MONGODB_URI="<url>/auth"
REDIS_URL="redis://localhost:6379"
```
### `backend/services/chat/.env`
```dotenv
PORT=8002
MONGODB_URI="<url>/chat"
```

### `backend/services/agent/.env`
```dotenv
PORT=8003
MONGODB_URI="<YOUR_COLLECTION>/agent"
GROQ_API_KEY=""
GOOGLE_API_KEY=""
CHAT_SERVICE="http://localhost:8002"
REDIS_URL="redis://localhost:6379"
TAVILY_API_KEY=""
OPENROUTER_API_KEY=""
```

## Installation & Setup

### 1. Initialize Packages (`npm init`)
- Yes, `frontend/` should also have a `package.json` (created via `npm create vite@latest` or `npm init`, since Vite/React/Redux/Firebase dependencies live there).
- In `backend/` and each service folder, run `npm init -y` if you haven't initialized manifests yet (or install dependencies directly in each service that runs independently):

```bash
# Frontend
cd frontend && npm install

# Backend workspaces / services
cd ../backend && npm init -y
cd gateway && npm init -y && npm install
cd ../services/auth && npm init -y && npm install
cd ../chat && npm init -y && npm install
cd ../agent && npm init -y && npm install
```

### 2. Start Infrastructure
- Start **Redis** on `localhost:6379` and verify MongoDB Atlas IP allowlists/URIs for `/auth`, `/chat`, and `/agent`.

### 3. Run Services 
```bash
# 1. Auth Service (:8001)
cd backend/services/auth && npm run dev

# 2. Chat Service (:8002)
cd backend/services/chat && npm run dev

# 3. Agent Service (:8003)
cd backend/services/agent && npm run dev

# 4. Gateway (:8000)
cd backend/gateway && npm run dev

# 5. Frontend (:5173)
cd frontend && npm run dev
```

