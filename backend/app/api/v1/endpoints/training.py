"""Interactive training and simulation endpoints."""

from fastapi import APIRouter, Depends

from app.core.security import get_current_user

router = APIRouter()


@router.get("/scenarios")
async def list_scenarios(current_user: dict = Depends(get_current_user)):
    """List training scenarios based on captured incidents."""
    return [
        {
            "id": "ts-1",
            "title": "Month-End Batch Failure Recovery",
            "description": "A critical month-end batch job has abended with a S0C7 data exception.",
            "difficulty": "advanced",
            "technology": "COBOL",
            "estimatedMinutes": 45,
            "maxScore": 100,
            "completionCount": 89,
            "avgScore": 72
        }
    ]


@router.get("/assessments")
async def list_assessments(current_user: dict = Depends(get_current_user)):
    """List user assessment history."""
    return [
        {
            "id": "a-1",
            "scenarioTitle": "DB2 Deadlock Investigation",
            "technology": "DB2",
            "score": 85,
            "maxScore": 100,
            "passed": True,
            "completedAt": "2026-06-05T14:30:00Z"
        }
    ]


@router.get("/certifications")
async def list_certifications(current_user: dict = Depends(get_current_user)):
    """List user certifications."""
    return [
        {
            "id": "cert-1",
            "name": "COBOL Batch Processing Specialist",
            "technology": "COBOL",
            "issuedAt": "2026-04-15T00:00:00Z",
            "expiresAt": "2027-04-15T00:00:00Z",
            "status": "active"
        }
    ]
