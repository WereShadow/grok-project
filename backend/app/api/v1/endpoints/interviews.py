"""AI Interview Agent endpoints."""

import uuid
from datetime import datetime

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.core.security import get_current_user

router = APIRouter()


class InterviewCreate(BaseModel):
    expert_id: str
    title: str
    topic_areas: list[str]


@router.get("/")
async def list_interviews(
    skip: int = 0, limit: int = 100, current_user: dict = Depends(get_current_user)
):
    """List AI interview sessions."""
    return [
        {
            "id": "int-1",
            "expertId": "exp-1",
            "expertName": "Jane Morrison",
            "title": "Core Banking Business Rules",
            "topicAreas": ["Business Rules", "Month-End Processing", "Error Handling"],
            "status": "completed",
            "completenessScore": 92,
            "totalQuestions": 45,
            "totalResponses": 45,
            "scheduledAt": "2026-06-01T09:00:00Z",
            "completedAt": "2026-06-01T11:30:00Z",
        }
    ]


@router.post("/")
async def schedule_interview(
    interview_data: InterviewCreate, current_user: dict = Depends(get_current_user)
):
    """Schedule a new AI interview."""
    return {
        "id": f"int-{uuid.uuid4()}",
        "status": "scheduled",
        "scheduledAt": datetime.now().isoformat(),
        **interview_data.model_dump()
    }


@router.get("/{interview_id}/questions")
async def get_interview_questions(interview_id: str, current_user: dict = Depends(get_current_user)):
    """Get AI-generated questions for an interview."""
    return [
        {
            "id": "q-1",
            "questionText": "Can you describe the business rules that govern the month-end GL reconciliation process?",
            "category": "Business Rules",
            "context": "Related to COBOL batch processing",
            "isFollowUp": False
        }
    ]
