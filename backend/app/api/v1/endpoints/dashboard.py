"""Dashboard and metrics endpoints."""

from typing import Dict, Any

from fastapi import APIRouter, Depends

from app.core.security import get_current_user

router = APIRouter()


@router.get("/metrics")
async def get_dashboard_metrics(current_user: dict = Depends(get_current_user)) -> Dict[str, Any]:
    """Get high-level executive dashboard metrics."""
    # Mock data return
    return {
        "captureRate": 87,
        "captureRateTrend": 12,
        "expertCoverage": 73,
        "expertCoverageTrend": 8,
        "retirementRisk": 42,
        "retirementRiskCount": 42,
        "knowledgeHealthScore": 8.2,
        "knowledgeHealthTrend": 5,
        "totalSessions": 1284,
        "totalArticles": 3467,
        "totalExperts": 156,
        "activeInterviews": 23,
    }

@router.get("/timeline")
async def get_capture_timeline(current_user: dict = Depends(get_current_user)):
    """Get timeline data for knowledge capture."""
    return [
        {"name": "Jan", "value": 65, "previous": 45},
        {"name": "Feb", "value": 78, "previous": 52},
        {"name": "Mar", "value": 82, "previous": 61},
    ]

@router.get("/tech-coverage")
async def get_tech_coverage(current_user: dict = Depends(get_current_user)):
    """Get expert coverage by technology."""
    return [
        {"name": "COBOL", "value": 85},
        {"name": "JCL", "value": 72},
        {"name": "RPG", "value": 68},
    ]

@router.get("/retirement-risk")
async def get_retirement_risk(current_user: dict = Depends(get_current_user)):
    """Get retirement risk timeline."""
    return [
        {"name": "Q1 2026", "value": 8},
        {"name": "Q2 2026", "value": 12},
    ]
