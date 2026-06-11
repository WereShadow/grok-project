<p align="center">
  <img src="docs/assets/lwe-logo.svg" alt="Legacy Wisdom Engine" width="120" height="120" />
</p>

<h1 align="center">Legacy Wisdom Engine</h1>

<p align="center">
  <strong>Capture · Preserve · Transfer — Enterprise Tribal Knowledge</strong>
</p>

<p align="center">
  <a href="#features"><img src="https://img.shields.io/badge/status-active-brightgreen?style=for-the-badge" alt="Status" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge" alt="License" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi" alt="FastAPI" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/Neo4j-5-008CC1?style=for-the-badge&logo=neo4j&logoColor=white" alt="Neo4j" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/Redis-7-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" /></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/Kubernetes-Ready-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white" alt="K8s" /></a>
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-tech-stack">Tech Stack</a> ·
  <a href="docs/api-spec.md">API Docs</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

---

## 🧠 What is LWE?

**Legacy Wisdom Engine (LWE)** is an enterprise-grade AI platform designed to **capture, preserve, structure, and transfer tribal knowledge** from retiring experts who maintain legacy software systems — COBOL, Mainframes, JCL, RPG, Fortran, SAP, AS/400, Industrial Control Systems, and proprietary enterprise software.

> **The Problem:** When experienced engineers retire, decades of undocumented institutional knowledge — debugging techniques, business rule rationale, system quirks, and operational wisdom — leaves with them. This creates catastrophic knowledge gaps in mission-critical systems.

> **The Solution:** LWE automatically captures expert workflows, conversations, debugging sessions, and historical system knowledge, then transforms them into searchable, executable, and continuously evolving organizational knowledge assets.

---

## ✨ Features

### 🎥 Multi-Modal Knowledge Capture
- Screen & audio recording during development sessions
- Real-time speech-to-text transcription (Whisper)
- IDE & terminal activity monitoring
- Code-to-speech synchronization
- Session replay with timestamp navigation

### 🤖 AI Interview Agent
- Dynamic, context-aware questioning engine
- Extracts tacit knowledge through guided conversations
- Knowledge completeness evaluation & scoring
- Voice and text interfaces
- Automatic follow-up question generation

### 💻 Legacy Code Intelligence
- Support for COBOL, JCL, RPG, PL/I, Fortran, C/C++, Java, SAP ABAP
- Dependency mapping & call graph generation
- Business rule extraction & documentation
- Dead code detection & impact analysis
- Auto-generated flowcharts and system maps

### 🕸️ Knowledge Graph (Neo4j)
- Rich entity model: Systems, Experts, Rules, Decisions, Failures
- Relationship mapping: DEPENDS_ON, CAUSES, FIXES, OWNS, BREAKS
- Interactive graph visualization
- Automatic updates from captured sessions

### 🔍 RAG Knowledge Retrieval
- Hybrid semantic + keyword search
- Citation support with source tracking
- Confidence scoring for answers
- Multi-source indexing (code, docs, transcripts, tickets, emails)

### 🧑‍💼 AI Expert Clones
- Digital avatars trained on individual expert knowledge
- Natural language Q&A with source citations
- Simulated troubleshooting sessions
- Reasoning pattern replication

### 🎮 Interactive Training Simulator
- Simulated production failure scenarios
- Historical incident replay
- Progressive hint system with expert guidance
- Skill assessment & certification tracking

### 🛡️ Enterprise Governance
- RBAC with SSO/MFA support
- GDPR, SOC2, ISO 27001 compliance
- Knowledge validation workflows
- Comprehensive audit logging
- Hallucination detection for AI outputs

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                        │
│   Dashboard │ Knowledge Explorer │ Expert Clone │ Training       │
│   Sessions  │ Code Intelligence  │ Interviews   │ Governance     │
└──────────────────────────┬──────────────────────────────────────┘
                           │ REST / WebSocket
┌──────────────────────────▼──────────────────────────────────────┐
│                     API Gateway (FastAPI)                        │
│  Auth │ Capture │ Interview │ CodeIntel │ RAG │ Clone │ Training│
└───┬──────┬──────────┬───────────┬──────────┬───────────┬───────┘
    │      │          │           │          │           │
┌───▼──┐ ┌─▼────┐ ┌──▼───┐ ┌────▼───┐ ┌───▼────┐ ┌───▼────┐
│Postgr│ │Neo4j │ │Redis │ │Weaviate│ │Whisper │ │LLM/RAG │
│ SQL  │ │Graph │ │Cache │ │Vector  │ │  ASR   │ │Pipeline│
└──────┘ └──────┘ └──────┘ └────────┘ └────────┘ └────────┘
```

> 📖 See [docs/architecture.md](docs/architecture.md) for detailed architecture documentation with data flow diagrams.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15, React 19, TypeScript, Tailwind CSS, ShadCN UI, Framer Motion, Recharts |
| **Backend** | Python 3.12, FastAPI, SQLAlchemy 2.0 (async), Pydantic v2 |
| **Databases** | PostgreSQL 16, Neo4j 5, Redis 7, Weaviate |
| **AI/ML** | LangChain, LangGraph, LlamaIndex, Whisper, PyTorch |
| **Auth** | JWT, RBAC, bcrypt, OAuth2 |
| **DevOps** | Docker, Kubernetes, GitHub Actions |
| **Monitoring** | Prometheus, Grafana (planned) |

---

## 🚀 Quick Start

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) & [Docker Compose](https://docs.docker.com/compose/install/) v2+
- [Node.js](https://nodejs.org/) 20+ (for local frontend development)
- [Python](https://www.python.org/) 3.12+ (for local backend development)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/legacy-wisdom-engine.git
cd legacy-wisdom-engine
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Start with Docker Compose

```bash
# Start all services (production mode)
docker compose up -d

# Or start in development mode with hot reload
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

### 4. Access the Platform

| Service | URL |
|---------|-----|
| **Frontend** | [http://localhost:3000](http://localhost:3000) |
| **API Docs** | [http://localhost:8000/docs](http://localhost:8000/docs) |
| **Neo4j Browser** | [http://localhost:7474](http://localhost:7474) |
| **API Health** | [http://localhost:8000/health](http://localhost:8000/health) |

### 5. Local Development (without Docker)

<details>
<summary>Frontend</summary>

```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)
</details>

<details>
<summary>Backend</summary>

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Run database migrations
alembic upgrade head

# Start the server
uvicorn app.main:app --reload --port 8000
```
API docs at [http://localhost:8000/docs](http://localhost:8000/docs)
</details>

---

## 📁 Project Structure

```
legacy-wisdom-engine/
├── frontend/                 # Next.js 15 application
│   ├── src/
│   │   ├── app/              # App Router pages
│   │   ├── components/       # React components
│   │   │   ├── ui/           # ShadCN UI primitives
│   │   │   └── layout/       # Layout components
│   │   ├── lib/              # Utilities & helpers
│   │   ├── types/            # TypeScript definitions
│   │   └── hooks/            # Custom React hooks
│   └── public/               # Static assets
│
├── backend/                  # FastAPI application
│   ├── app/
│   │   ├── api/v1/           # API route handlers
│   │   ├── core/             # Config, DB, auth
│   │   ├── models/           # SQLAlchemy ORM models
│   │   ├── schemas/          # Pydantic DTOs
│   │   └── services/         # Business logic
│   ├── alembic/              # Database migrations
│   └── tests/                # Test suite
│
├── k8s/                      # Kubernetes manifests
├── docs/                     # Documentation
├── .github/                  # GitHub Actions & templates
├── docker-compose.yml        # Production compose
├── docker-compose.dev.yml    # Development overrides
└── .env.example              # Environment template
```

---

## 📊 Dashboard Pages

| Page | Description |
|------|-------------|
| **Executive Dashboard** | KPIs, capture rates, retirement risk, knowledge health |
| **Knowledge Explorer** | Search, graph visualization, timeline view |
| **Session Viewer** | Video replay with synced transcripts & code |
| **Expert Clone Chat** | Conversational AI with source citations |
| **Training Center** | Simulations, assessments, certifications |
| **Interview Agent** | AI-guided knowledge extraction interviews |
| **Code Intelligence** | Legacy code analysis, dependencies, business rules |
| **Governance** | Audit logs, compliance, validation workflows |
| **Settings** | Profile, integrations, API keys, appearance |

---

## 🔌 API Overview

All API endpoints are prefixed with `/api/v1/`. Full documentation available at `/docs` (Swagger UI) or `/redoc` (ReDoc).

| Module | Endpoints | Description |
|--------|-----------|-------------|
| Auth | `/auth/*` | Login, register, token refresh |
| Dashboard | `/dashboard/*` | Metrics, health scores, alerts |
| Capture | `/capture/*` | Session management, recordings |
| Interviews | `/interviews/*` | AI interview sessions |
| Knowledge | `/knowledge/*` | Articles, search, business rules |
| Code Intel | `/code/*` | Repository analysis, dependencies |
| Clones | `/clones/*` | Expert clone chat |
| Training | `/training/*` | Scenarios, assessments |
| Governance | `/governance/*` | Audit logs, compliance |
| RAG | `/rag/*` | Knowledge retrieval, ingestion |
| Graph | `/graph/*` | Knowledge graph operations |

> 📖 See [docs/api-spec.md](docs/api-spec.md) for complete API specification with request/response examples.

---

## 🔐 Security

- **Authentication**: JWT with access + refresh tokens
- **Authorization**: Role-Based Access Control (RBAC) with fine-grained permissions
- **Encryption**: AES-256 at rest, TLS 1.3 in transit
- **Compliance**: GDPR, SOC2, ISO 27001 controls
- **Audit**: Comprehensive logging of all user actions

> 📖 See [docs/security.md](docs/security.md) for the full security model.

---

## 🚢 Deployment

### Docker Compose (Development/Staging)

```bash
docker compose up -d
```

### Kubernetes (Production)

```bash
kubectl apply -f k8s/namespace.yml
kubectl apply -f k8s/
```

> 📖 See [docs/getting-started.md](docs/getting-started.md) for detailed deployment instructions.

---

## 🗺️ Roadmap

### Phase 1 — MVP ✅
- [x] Complete frontend dashboard (9 pages)
- [x] FastAPI backend with mock AI
- [x] PostgreSQL + Neo4j + Redis
- [x] Docker Compose deployment
- [x] JWT authentication + RBAC

### Phase 2 — AI Integration
- [ ] Whisper ASR for real-time transcription
- [ ] LLM-powered interview agent
- [ ] RAG pipeline with Weaviate
- [ ] Expert clone training pipeline
- [ ] Code analysis engine for COBOL/JCL/RPG

### Phase 3 — Enterprise Features
- [ ] SSO/SAML integration
- [ ] MFA enforcement
- [ ] IDE plugins (VS Code, IntelliJ)
- [ ] Advanced knowledge graph analytics
- [ ] Training scenario generator

### Phase 4 — Scale
- [ ] Multi-tenant architecture
- [ ] Horizontal scaling
- [ ] Advanced monitoring (Prometheus/Grafana)
- [ ] A/B testing framework
- [ ] Custom LLM fine-tuning

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/), [FastAPI](https://fastapi.tiangolo.com/), [ShadCN UI](https://ui.shadcn.com/)
- Knowledge graph powered by [Neo4j](https://neo4j.com/)
- Vector search by [Weaviate](https://weaviate.io/)
- AI capabilities via [LangChain](https://langchain.com/) and [LlamaIndex](https://www.llamaindex.ai/)

---

<p align="center">
  <strong>Preserving decades of engineering wisdom, one expert at a time.</strong>
</p>
