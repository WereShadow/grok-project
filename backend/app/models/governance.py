"""Governance models for audit logging, knowledge validation, and compliance.

These models support organizational governance requirements including
audit trails, knowledge review workflows, and compliance tracking.
"""

import uuid
from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, String, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class AuditLog(BaseModel):
    """An audit log entry tracking user actions.

    Attributes:
        user_id: The user who performed the action.
        action: The action performed (e.g., 'create', 'update', 'delete').
        resource_type: Type of resource affected (e.g., 'knowledge_article').
        resource_id: ID of the specific resource.
        details: JSON with additional action details.
        ip_address: Client IP address.
        user_agent: Client user agent string.
        severity: Log severity level.
    """

    __tablename__ = "audit_logs"

    user_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    action: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    resource_type: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    resource_id: Mapped[str | None] = mapped_column(String(255), nullable=True)
    details: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(45), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(512), nullable=True)
    severity: Mapped[str] = mapped_column(
        String(20),
        default="info",
        server_default="info",
        index=True,
    )

    def __repr__(self) -> str:
        """Return a string representation of the AuditLog."""
        return f"<AuditLog(id={self.id}, action={self.action!r}, resource={self.resource_type})>"


class KnowledgeValidation(BaseModel):
    """A validation review for a knowledge article.

    Tracks the review workflow where experts and managers validate
    the accuracy and completeness of captured knowledge.

    Attributes:
        article_id: The article being validated.
        reviewer_id: The user performing the review.
        status: Review status.
        comments: Reviewer comments.
        confidence_level: Reviewer's confidence in the article accuracy.
        validated_at: When the validation decision was made.
    """

    __tablename__ = "knowledge_validations"

    article_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("knowledge_articles.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    reviewer_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    status: Mapped[str] = mapped_column(
        String(20),
        default="pending",
        server_default="pending",
        index=True,
    )
    comments: Mapped[str | None] = mapped_column(Text, nullable=True)
    confidence_level: Mapped[str | None] = mapped_column(String(20), nullable=True)
    validated_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    article: Mapped["KnowledgeArticle"] = relationship(  # noqa: F821
        back_populates="validations",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the KnowledgeValidation."""
        return f"<KnowledgeValidation(id={self.id}, status={self.status})>"


class ComplianceRecord(BaseModel):
    """A compliance control tracking record.

    Attributes:
        framework: Compliance framework (GDPR, SOC2, ISO27001).
        control_id: Framework-specific control identifier.
        control_name: Human-readable control name.
        status: Current compliance status.
        evidence: Evidence supporting the compliance status.
        last_assessed_at: When this control was last assessed.
        next_assessment_at: When the next assessment is due.
    """

    __tablename__ = "compliance_records"

    framework: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    control_id: Mapped[str] = mapped_column(String(50), nullable=False)
    control_name: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[str] = mapped_column(
        String(20),
        default="in_progress",
        index=True,
    )
    evidence: Mapped[str | None] = mapped_column(Text, nullable=True)
    last_assessed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
    next_assessment_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    def __repr__(self) -> str:
        """Return a string representation of the ComplianceRecord."""
        return (
            f"<ComplianceRecord(framework={self.framework}, "
            f"control={self.control_id}, status={self.status})>"
        )
