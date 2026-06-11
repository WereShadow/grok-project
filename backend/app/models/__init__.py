"""SQLAlchemy ORM models for the Legacy Wisdom Engine.

Import all models here to ensure they are registered with the
DeclarativeBase metadata for Alembic migration auto-generation.
"""

from app.models.capture import CaptureSession, CodeSnapshot, Transcript
from app.models.clone import CloneConversation, CloneMessage, ExpertClone
from app.models.code_intel import CodeAnalysis, CodeRepository, DependencyMap
from app.models.governance import AuditLog, ComplianceRecord, KnowledgeValidation
from app.models.interview import InterviewQuestion, InterviewResponse, InterviewSession
from app.models.knowledge import BusinessRule, ExpertInsight, KnowledgeArticle
from app.models.training import Assessment, Certification, TrainingScenario, TrainingSession
from app.models.user import Role, User, UserRole

__all__ = [
    "User",
    "Role",
    "UserRole",
    "KnowledgeArticle",
    "BusinessRule",
    "ExpertInsight",
    "CaptureSession",
    "Transcript",
    "CodeSnapshot",
    "InterviewSession",
    "InterviewQuestion",
    "InterviewResponse",
    "CodeRepository",
    "CodeAnalysis",
    "DependencyMap",
    "ExpertClone",
    "CloneConversation",
    "CloneMessage",
    "TrainingScenario",
    "TrainingSession",
    "Assessment",
    "Certification",
    "AuditLog",
    "KnowledgeValidation",
    "ComplianceRecord",
]
