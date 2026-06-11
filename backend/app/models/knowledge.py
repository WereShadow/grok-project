"""Knowledge domain models for articles, business rules, and expert insights.

These models store the captured and structured knowledge extracted from
expert sessions, code analysis, and manual documentation.
"""

import uuid

from sqlalchemy import JSON, Float, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class KnowledgeArticle(BaseModel):
    """A knowledge article capturing expert wisdom on a topic.

    Attributes:
        title: Article title.
        content: Full article content in markdown.
        summary: AI-generated summary of the article.
        technology: Primary technology the article covers.
        expert_id: The expert who contributed this knowledge.
        confidence_score: AI confidence in the extracted knowledge (0.0-1.0).
        status: Review workflow status.
        tags: JSON array of categorization tags.
        view_count: Number of times the article has been viewed.
    """

    __tablename__ = "knowledge_articles"

    title: Mapped[str] = mapped_column(String(500), nullable=False, index=True)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    summary: Mapped[str | None] = mapped_column(Text, nullable=True)
    technology: Mapped[str | None] = mapped_column(String(100), nullable=True, index=True)
    expert_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    confidence_score: Mapped[float] = mapped_column(Float, default=0.0)
    status: Mapped[str] = mapped_column(
        String(20),
        default="draft",
        server_default="draft",
        index=True,
    )
    tags: Mapped[dict | None] = mapped_column(JSON, nullable=True, default=list)
    view_count: Mapped[int] = mapped_column(Integer, default=0, server_default="0")

    # Relationships
    expert: Mapped["User"] = relationship(  # noqa: F821
        "User",
        back_populates="knowledge_articles",
        lazy="selectin",
    )
    validations: Mapped[list] = relationship(
        "KnowledgeValidation",
        back_populates="article",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the KnowledgeArticle."""
        return f"<KnowledgeArticle(id={self.id}, title={self.title!r}, status={self.status})>"


class BusinessRule(BaseModel):
    """A business rule extracted from code or expert knowledge.

    Attributes:
        name: Short name for the business rule.
        description: Detailed description of what the rule does.
        system: The system or application this rule belongs to.
        module: The specific module within the system.
        logic: The actual business logic in pseudocode or natural language.
        expert_id: The expert who validated or provided this rule.
        source_code_ref: Reference to the source code location.
        confidence_score: Confidence in the extraction accuracy.
    """

    __tablename__ = "business_rules"

    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    system: Mapped[str | None] = mapped_column(String(100), nullable=True, index=True)
    module: Mapped[str | None] = mapped_column(String(100), nullable=True)
    logic: Mapped[str | None] = mapped_column(Text, nullable=True)
    expert_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
    )
    source_code_ref: Mapped[str | None] = mapped_column(String(500), nullable=True)
    confidence_score: Mapped[float] = mapped_column(Float, default=0.0)

    def __repr__(self) -> str:
        """Return a string representation of the BusinessRule."""
        return f"<BusinessRule(id={self.id}, name={self.name!r})>"


class ExpertInsight(BaseModel):
    """An insight captured from an expert during a session or interview.

    Attributes:
        expert_id: The expert who provided this insight.
        topic: The topic area of the insight.
        insight: The actual insight content.
        context: Additional context about when/why this insight was shared.
        confidence_score: Confidence in the captured insight.
        source_session_id: The session from which this insight was extracted.
    """

    __tablename__ = "expert_insights"

    expert_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    topic: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    insight: Mapped[str] = mapped_column(Text, nullable=False)
    context: Mapped[str | None] = mapped_column(Text, nullable=True)
    confidence_score: Mapped[float] = mapped_column(Float, default=0.0)
    source_session_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        nullable=True,
    )

    def __repr__(self) -> str:
        """Return a string representation of the ExpertInsight."""
        return f"<ExpertInsight(id={self.id}, topic={self.topic!r})>"
