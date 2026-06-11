"""Training and certification models for knowledge transfer.

These models support interactive training scenarios, user progress
tracking, assessments, and certification management.
"""

import uuid
from datetime import datetime

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class TrainingScenario(BaseModel):
    """A training scenario for knowledge transfer.

    Attributes:
        title: Scenario title.
        description: Detailed description of the scenario.
        difficulty: Difficulty level (beginner/intermediate/advanced).
        technology: Primary technology covered.
        estimated_duration_minutes: Estimated completion time.
        scenario_data: JSON with scenario content, steps, and challenges.
        expert_hints: JSON array of hints from the expert.
        max_score: Maximum achievable score.
        completion_count: Number of times this scenario has been completed.
        avg_score: Average score across all completions.
    """

    __tablename__ = "training_scenarios"

    title: Mapped[str] = mapped_column(String(500), nullable=False, index=True)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    difficulty: Mapped[str] = mapped_column(
        String(20),
        default="beginner",
        index=True,
    )
    technology: Mapped[str | None] = mapped_column(String(100), nullable=True, index=True)
    estimated_duration_minutes: Mapped[int] = mapped_column(Integer, default=30)
    scenario_data: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    expert_hints: Mapped[dict | None] = mapped_column(JSON, nullable=True, default=list)
    max_score: Mapped[int] = mapped_column(Integer, default=100)
    completion_count: Mapped[int] = mapped_column(Integer, default=0)
    avg_score: Mapped[float] = mapped_column(Float, default=0.0)

    # Relationships
    sessions: Mapped[list["TrainingSession"]] = relationship(
        back_populates="scenario",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the TrainingScenario."""
        return f"<TrainingScenario(id={self.id}, title={self.title!r})>"


class TrainingSession(BaseModel):
    """A user's attempt at completing a training scenario.

    Attributes:
        scenario_id: The training scenario being attempted.
        user_id: The user taking the training.
        status: Current session status.
        score: Current or final score.
        time_spent_seconds: Total time spent in the session.
        hints_used: Number of hints consumed.
        started_at: When the session began.
        completed_at: When the session was completed.
    """

    __tablename__ = "training_sessions"

    scenario_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("training_scenarios.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    status: Mapped[str] = mapped_column(
        String(20),
        default="in_progress",
        index=True,
    )
    score: Mapped[int] = mapped_column(Integer, default=0)
    time_spent_seconds: Mapped[int] = mapped_column(Integer, default=0)
    hints_used: Mapped[int] = mapped_column(Integer, default=0)
    started_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )
    completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    scenario: Mapped["TrainingScenario"] = relationship(
        back_populates="sessions",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the TrainingSession."""
        return f"<TrainingSession(id={self.id}, status={self.status}, score={self.score})>"


class Assessment(BaseModel):
    """An assessment result for a user on a scenario.

    Attributes:
        user_id: The assessed user.
        scenario_id: The scenario assessed against.
        score: Achieved score.
        max_score: Maximum possible score.
        passed: Whether the user passed.
        feedback: AI-generated feedback on performance.
    """

    __tablename__ = "assessments"

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    scenario_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("training_scenarios.id", ondelete="SET NULL"),
        nullable=True,
    )
    score: Mapped[int] = mapped_column(Integer, nullable=False)
    max_score: Mapped[int] = mapped_column(Integer, nullable=False)
    passed: Mapped[bool] = mapped_column(Boolean, default=False)
    feedback: Mapped[str | None] = mapped_column(Text, nullable=True)

    def __repr__(self) -> str:
        """Return a string representation of the Assessment."""
        return f"<Assessment(id={self.id}, score={self.score}/{self.max_score})>"


class Certification(BaseModel):
    """A certification earned by a user.

    Attributes:
        user_id: The certified user.
        name: Certification name.
        technology: Technology the certification covers.
        issued_at: When the certification was issued.
        expires_at: When the certification expires.
        status: Current certification status.
    """

    __tablename__ = "certifications"

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    technology: Mapped[str | None] = mapped_column(String(100), nullable=True)
    issued_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )
    expires_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
    status: Mapped[str] = mapped_column(String(20), default="active")

    def __repr__(self) -> str:
        """Return a string representation of the Certification."""
        return f"<Certification(id={self.id}, name={self.name!r}, status={self.status})>"
