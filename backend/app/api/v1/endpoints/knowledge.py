"""Knowledge base and articles endpoints."""

from fastapi import APIRouter, Depends

from app.core.security import get_current_user

router = APIRouter()


@router.get("/articles")
async def list_articles(
    skip: int = 0, limit: int = 100, current_user: dict = Depends(get_current_user)
):
    """List knowledge articles."""
    return [
        {
            "id": "ka-1",
            "title": "COBOL Batch Processing: Month-End Close Procedures",
            "summary": "Step-by-step guide for the critical month-end batch processing workflow.",
            "technology": "COBOL",
            "expertName": "Jane Morrison",
            "confidenceScore": 0.95,
            "status": "approved",
            "tags": ["batch", "month-end"],
            "viewCount": 234,
            "updatedAt": "2026-06-01T14:00:00Z"
        }
    ]


@router.get("/articles/{article_id}")
async def get_article(article_id: str, current_user: dict = Depends(get_current_user)):
    """Get a specific knowledge article."""
    return {
        "id": article_id,
        "title": "COBOL Batch Processing: Month-End Close Procedures",
        "content": "Detailed documentation...",
    }


@router.get("/rules")
async def list_business_rules(
    skip: int = 0, limit: int = 100, current_user: dict = Depends(get_current_user)
):
    """List extracted business rules."""
    return [
        {
            "id": "br-1",
            "name": "GL Posting Cutoff Rule",
            "description": "All GL postings must be completed before 23:00 EST.",
            "system": "Core Banking",
            "module": "ACCT-POSTING",
            "logic": "IF POSTING_TIME > 23:00 AND PERIOD = MONTH_END THEN REQUIRE_APPROVAL(VP_LEVEL)",
            "expertName": "Jane Morrison",
            "confidenceScore": 0.96
        }
    ]
