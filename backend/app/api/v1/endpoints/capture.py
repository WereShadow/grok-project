"""Knowledge capture session endpoints."""

import uuid
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from app.core.security import get_current_user

router = APIRouter()


class SessionCreate(BaseModel):
    expert_id: str
    title: str
    description: str
    session_type: str
    technologies: list[str]


@router.get("/")
async def list_sessions(
    skip: int = 0, limit: int = 100, current_user: dict = Depends(get_current_user)
):
    """List knowledge capture sessions."""
    # Return mock data
    return [
        {
            "id": "ses-1",
            "expertId": "exp-1",
            "expertName": "Jane Morrison",
            "title": "COBOL Batch Processing — Month-End Close",
            "description": "Walkthrough of the month-end batch processing sequence.",
            "sessionType": "screen",
            "status": "completed",
            "durationSeconds": 5400,
            "technologies": ["COBOL", "JCL", "DB2"],
            "createdAt": "2026-06-10T09:00:00Z",
            "completedAt": "2026-06-10T10:30:00Z",
        }
    ]


@router.post("/")
async def create_session(
    session_data: SessionCreate, current_user: dict = Depends(get_current_user)
):
    """Create a new knowledge capture session."""
    return {
        "id": f"ses-{uuid.uuid4()}",
        "status": "recording",
        "createdAt": datetime.now().isoformat(),
        **session_data.model_dump()
    }


@router.get("/{session_id}")
async def get_session(session_id: str, current_user: dict = Depends(get_current_user)):
    """Get details of a specific capture session."""
    return {
        "id": session_id,
        "title": "COBOL Batch Processing",
        "status": "completed",
    }


@router.get("/{session_id}/transcript")
async def get_session_transcript(session_id: str, current_user: dict = Depends(get_current_user)):
    """Get the transcript for a session."""
    return {
        "sessionId": session_id,
        "segments": [
            {"speaker": "Jane", "text": "Hello world", "startTime": 0, "endTime": 5}
        ]
    }
