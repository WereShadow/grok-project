"""Interview session models for structured knowledge extraction.

These models support AI-guided interview workflows where questions
are dynamically generated based on expert responses and topic areas.
"""

import uuid
from datetime import datetime

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class InterviewSession(BaseModel):
    """A structured interview session with an expert.

    Attributes:
        expert_id: The expert being interviewed.
        interviewer_id: The user or AI conducting the interview.
        title: Interview session title.
        topic_areas: JSON array of topic areas to cover.
        status: Current interview status.
        completeness_score: How thoroughly topics were covered (0.0-1.0).
        total_questions: Number of questions asked.
        total_responses: Number of responses received.
        scheduled_at: When the interview is scheduled.
        started_at: When the interview actually started.
        completed_at: When the interview was completed.
    """

    __tablename__ = "interview_sessions"

    expert_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    interviewer_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
    )
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    topic_areas: Mapped[dict | None] = mapped_column(JSON, nullable=True, default=list)
    status: Mapped[str] = mapped_column(
        String(20),
        default="scheduled",
        server_default="scheduled",
        index=True,
    )
    completeness_score: Mapped[float] = mapped_column(Float, default=0.0)
    total_questions: Mapped[int] = mapped_column(Integer, default=0)
    total_responses: Mapped[int] = mapped_column(Integer, default=0)
    scheduled_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
    started_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
    completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    questions: Mapped[list["InterviewQuestion"]] = relationship(
        back_populates="session",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the InterviewSession."""
        return f"<InterviewSession(id={self.id}, title={self.title!r}, status={self.status})>"


class InterviewQuestion(BaseModel):
    """A question asked during an interview session.

    Attributes:
        session_id: The parent interview session.
        question_text: The full question text.
        context: AI-generated context for why this question is relevant.
        category: Topic category (e.g., 'architecture', 'process').
        order_index: Order in which the question was asked.
        is_follow_up: Whether this is a follow-up to a previous question.
        parent_question_id: The question this follows up on, if applicable.
    """

    __tablename__ = "interview_questions"

    session_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("interview_sessions.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    question_text: Mapped[str] = mapped_column(Text, nullable=False)
    context: Mapped[str | None] = mapped_column(Text, nullable=True)
    category: Mapped[str | None] = mapped_column(String(100), nullable=True)
    order_index: Mapped[int] = mapped_column(Integer, default=0)
    is_follow_up: Mapped[bool] = mapped_column(Boolean, default=False)
    parent_question_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("interview_questions.id", ondelete="SET NULL"),
        nullable=True,
    )

    # Relationships
    session: Mapped["InterviewSession"] = relationship(
        back_populates="questions",
        lazy="selectin",
    )
    responses: Mapped[list["InterviewResponse"]] = relationship(
        back_populates="question",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the InterviewQuestion."""
        return f"<InterviewQuestion(id={self.id}, order={self.order_index})>"


class InterviewResponse(BaseModel):
    """An expert's response to an interview question.

    Attributes:
        question_id: The question being answered.
        response_text: The expert's response text.
        confidence_score: AI confidence in the captured response.
        knowledge_extracted: JSON with structured knowledge extracted from the response.
    """

    __tablename__ = "interview_responses"

    question_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("interview_questions.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    response_text: Mapped[str] = mapped_column(Text, nullable=False)
    confidence_score: Mapped[float] = mapped_column(Float, default=0.0)
    knowledge_extracted: Mapped[dict | None] = mapped_column(JSON, nullable=True)

    # Relationships
    question: Mapped["InterviewQuestion"] = relationship(
        back_populates="responses",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the InterviewResponse."""
        return f"<InterviewResponse(id={self.id}, question_id={self.question_id})>"
