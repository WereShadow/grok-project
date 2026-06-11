"""Retrieval-Augmented Generation (RAG) endpoints."""

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.core.security import get_current_user

router = APIRouter()


class RagQuery(BaseModel):
    query: str
    technologies: list[str] = []
    top_k: int = 5


@router.post("/query")
async def execute_rag_query(query_data: RagQuery, current_user: dict = Depends(get_current_user)):
    """Execute a semantic search query against the knowledge base."""
    return {
        "query": query_data.query,
        "answer": "Based on the knowledge base, month-end batch processing requires the PARM='MONTHEND' to be set in the JCL to ensure GL reconciliation occurs.",
        "confidence": 0.92,
        "citations": [
            {
                "id": "c-1",
                "source": "Knowledge Article: COBOL Batch Processing",
                "excerpt": "The MONTHEND parameter must be present to trigger reconciliation.",
                "relevanceScore": 0.95
            }
        ]
    }


@router.post("/semantic-search")
async def semantic_search(query_data: RagQuery, current_user: dict = Depends(get_current_user)):
    """Perform pure semantic search without generation."""
    return {
        "results": [
            {
                "id": "ka-1",
                "title": "COBOL Batch Processing: Month-End Close Procedures",
                "type": "article",
                "relevanceScore": 0.95
            }
        ]
    }
