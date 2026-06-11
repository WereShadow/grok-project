"""API v1 master router — aggregates all endpoint routers."""

from fastapi import APIRouter

from app.api.v1.endpoints import auth, dashboard, capture, interviews, knowledge, code_intel, clones, training, governance, rag, graph

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])
api_router.include_router(capture.router, prefix="/capture", tags=["capture"])
api_router.include_router(interviews.router, prefix="/interviews", tags=["interviews"])
api_router.include_router(knowledge.router, prefix="/knowledge", tags=["knowledge"])
api_router.include_router(code_intel.router, prefix="/code", tags=["code-intel"])
api_router.include_router(clones.router, prefix="/clones", tags=["clones"])
api_router.include_router(training.router, prefix="/training", tags=["training"])
api_router.include_router(governance.router, prefix="/governance", tags=["governance"])
api_router.include_router(rag.router, prefix="/rag", tags=["rag"])
api_router.include_router(graph.router, prefix="/graph", tags=["graph"])
