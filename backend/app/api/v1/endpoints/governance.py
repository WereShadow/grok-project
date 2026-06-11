"""Governance, audit, and compliance endpoints."""

from fastapi import APIRouter, Depends

from app.core.security import get_current_user

router = APIRouter()


@router.get("/audit-logs")
async def list_audit_logs(current_user: dict = Depends(get_current_user)):
    """List system audit logs."""
    return [
        {
            "id": "al-1",
            "userId": "u-1",
            "userName": "Admin User",
            "action": "LOGIN",
            "resourceType": "auth",
            "resourceId": "",
            "details": "Successful login via SSO",
            "ipAddress": "10.0.1.100",
            "severity": "info",
            "createdAt": "2026-06-11T09:00:00Z"
        }
    ]


@router.get("/compliance")
async def list_compliance_records(current_user: dict = Depends(get_current_user)):
    """List compliance status for frameworks like SOC2, GDPR."""
    return [
        {
            "id": "cr-1",
            "framework": "GDPR",
            "controlId": "GDPR-1",
            "controlName": "Data Processing Records",
            "status": "compliant",
            "lastAssessedAt": "2026-05-15T00:00:00Z",
            "nextAssessmentAt": "2026-08-15T00:00:00Z"
        }
    ]


@router.get("/validations")
async def list_knowledge_validations(current_user: dict = Depends(get_current_user)):
    """List pending knowledge validation requests."""
    return [
        {
            "id": "kv-1",
            "articleTitle": "COBOL Copybook Standards",
            "articleId": "ka-11",
            "reviewerName": "Tom Bradley",
            "status": "pending",
            "confidenceLevel": 0.85,
            "comments": "",
            "createdAt": "2026-06-11T07:00:00Z"
        }
    ]
