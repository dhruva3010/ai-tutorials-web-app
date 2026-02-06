# AI Learning Platform

A full-stack web application for learning AI fundamentals through interactive tutorials, code playgrounds, and quizzes with progress tracking.

## Tech Stack

- **Frontend:** Next.js 16 (App Router) + Tailwind CSS 4 + TypeScript
- **Backend:** Python FastAPI + SQLite
- **Key Libraries:** react-markdown, rehype-highlight, next-themes, lucide-react

## Modules

| Module | Topics |
|--------|--------|
| **AI/ML Fundamentals** | What is AI, Neural Networks, Training Basics, Embeddings & Tokens, Transformers |
| **RAG** | What is RAG, Vector Databases, Document Chunking, Embedding Models, Retrieval Pipelines |
| **Local LLM Setup** | Why Local LLMs, Ollama Setup, llama.cpp, Quantization, Hardware & Model Selection |
| **Prompt Engineering** | Prompt Basics, System Prompts, Few-Shot Learning, Chain-of-Thought, Structured Outputs |

Each module contains 5 lessons with markdown content, interactive code playgrounds, and a quiz (4-5 questions).

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at `http://localhost:8000`. Swagger docs available at `http://localhost:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Project Structure

```
├── frontend/
│   └── src/
│       ├── app/                    # Next.js pages (dashboard, module, lesson)
│       ├── components/             # UI, layout, lesson, dashboard components
│       ├── content/                # 20 lesson files + quiz data across 4 modules
│       ├── hooks/                  # useProgress hook
│       └── lib/                    # API client, types, utils
│
└── backend/
    ├── main.py                     # FastAPI app entry
    ├── database.py                 # SQLite schema & connection
    ├── models.py                   # Pydantic schemas
    └── routers/                    # user, progress, quiz endpoints
```

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/user` | Create anonymous user (returns UUID) |
| GET | `/api/progress` | Get all progress for user |
| GET | `/api/progress/{module}` | Get progress for one module |
| PUT | `/api/progress/{module}/{lesson}` | Mark lesson complete |
| POST | `/api/quiz/{module}/{lesson}/submit` | Submit quiz answers |
| GET | `/api/quiz/{module}/{lesson}/attempts` | Get quiz attempt history |
| GET | `/api/health` | Health check |

User identity is sent via the `X-User-Id` header (UUID stored in localStorage).

## Features

- Dark/light theme toggle
- Progress tracking persisted to SQLite
- Anonymous users (no sign-up required)
- Code playgrounds with copy-to-clipboard
- Quizzes with instant feedback and 70% pass threshold
- Responsive sidebar layout
- Loading skeletons during navigation
