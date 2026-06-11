"""Legacy Wisdom Engine — FastAPI Application."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.router import api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application startup and shutdown events."""
    # Startup
    print(f"🚀 Starting {settings.APP_NAME} API v1.0.0")
    print(f"📊 Environment: {settings.ENVIRONMENT}")
    print(f"🔗 Database: {settings.POSTGRES_HOST}:{settings.POSTGRES_PORT}/{settings.POSTGRES_DB}")
    yield
    # Shutdown
    print(f"👋 Shutting down {settings.APP_NAME}")


app = FastAPI(
    title=settings.APP_NAME,
    description="""
## Legacy Wisdom Engine API

Enterprise platform for capturing, preserving, and transferring tribal knowledge
from retiring experts on legacy software systems.

### Modules
- **Auth** — JWT authentication and user management
- **Dashboard** — Executive metrics and analytics
- **Capture** — Multi-modal knowledge capture sessions
- **Interviews** — AI-powered knowledge extraction interviews
- **Knowledge** — Knowledge articles, business rules, and insights
- **Code Intelligence** — Legacy code analysis and dependency mapping
- **Expert Clones** — AI expert avatars for Q&A
- **Training** — Interactive training scenarios and assessments
- **Governance** — Audit logs, compliance, and validation
- **RAG** — Retrieval-augmented generation queries
- **Graph** — Knowledge graph operations
    """,
    version="1.0.0",
    lifespan=lifespan,
    openapi_tags=[
        {"name": "auth", "description": "Authentication and authorization"},
        {"name": "dashboard", "description": "Executive dashboard metrics"},
        {"name": "capture", "description": "Knowledge capture sessions"},
        {"name": "interviews", "description": "AI interview agent"},
        {"name": "knowledge", "description": "Knowledge base management"},
        {"name": "code-intel", "description": "Legacy code intelligence"},
        {"name": "clones", "description": "AI expert clones"},
        {"name": "training", "description": "Training scenarios and assessments"},
        {"name": "governance", "description": "Governance and compliance"},
        {"name": "rag", "description": "RAG knowledge retrieval"},
        {"name": "graph", "description": "Knowledge graph operations"},
    ],
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API router
app.include_router(api_router, prefix=settings.API_V1_PREFIX)


@app.get("/health", tags=["system"])
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
        "version": "1.0.0",
        "environment": settings.ENVIRONMENT,
    }


@app.get("/", tags=["system"])
async def root():
    """Root endpoint with API information."""
    return {
        "name": settings.APP_NAME,
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc",
        "health": "/health",
        "api": settings.API_V1_PREFIX,
    }
