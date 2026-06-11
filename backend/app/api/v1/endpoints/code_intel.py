"""Legacy code intelligence endpoints."""

from fastapi import APIRouter, Depends

from app.core.security import get_current_user

router = APIRouter()


@router.get("/repositories")
async def list_repositories(current_user: dict = Depends(get_current_user)):
    """List source code repositories analyzed by the platform."""
    return [
        {
            "id": "repo-1",
            "name": "core-banking-cobol",
            "description": "Core banking transaction processing modules",
            "language": "COBOL",
            "totalFiles": 342,
            "totalLines": 485000,
            "lastAnalyzedAt": "2026-06-10T08:00:00Z"
        }
    ]


@router.get("/analyses")
async def list_analyses(current_user: dict = Depends(get_current_user)):
    """List code analysis runs."""
    return [
        {
            "id": "ca-1",
            "repositoryId": "repo-1",
            "repositoryName": "core-banking-cobol",
            "analysisType": "dependency",
            "status": "completed",
            "findingsCount": 1247,
            "createdAt": "2026-06-10T08:00:00Z"
        }
    ]
