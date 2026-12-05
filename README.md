# MetroSetu Pune

**MetroSetu Pune** is an AI-powered urban mobility assistant and Progressive Web App (PWA) for Pune Metro commuters.

## Architecture

MetroSetu Pune is structured as a TypeScript monorepo:

- `frontend/` — Vite + React + TypeScript + Tailwind CSS PWA
- `backend/` — Node.js + Express + TypeScript + Zod API service
- `shared/types/` — Shared TypeScript contracts across frontend and backend
- `shared/data/` — Verified static JSON datasets (source of truth for hackathon MVP)

## Local Setup

### Prerequisites

- Node.js 20+ and npm

### 1. Environment Configuration

Copy the root `.env.example` values into `backend/.env` (for `PORT`, `GEMINI_API_KEY`, `GEMINI_MODEL`) and `frontend/.env.local` (for `VITE_API_BASE_URL`).

> **Security:** Keep `GEMINI_API_KEY` strictly in `backend/.env`. Never expose it with a `VITE_` prefix.

### 2. Install & Run

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in a separate terminal)
cd frontend
npm install
npm run dev
```

### 3. Build, Lint & Test

```bash
# Backend
cd backend && npm run build && npm run lint && npm test

# Frontend
cd frontend && npm run build && npm run lint && npm test
```

## Team

- Sumit Tiwari (`sumittiwari1302`)
- Khushi Shah (`shahkhushi0307`)
- Rudraabhishek Sharma

## License

MIT — see [LICENSE](LICENSE).
