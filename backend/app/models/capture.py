"""Capture session models for screen, audio, video, and terminal recording.

These models track knowledge capture sessions, their transcripts,
and code snapshots taken during the recording.
"""

import uuid
from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class CaptureSession(BaseModel):
    """A knowledge capture session recording.

    Attributes:
        expert_id: The expert performing the session.
        title: Session title.
        description: Description of what is being captured.
        session_type: Type of capture (screen/audio/video/meeting/terminal).
        status: Current session status.
        duration_seconds: Total recording duration.
        technologies: JSON array of technologies demonstrated.
        recording_url: URL to the stored recording file.
        completed_at: When the session was completed.
    """

    __tablename__ = "capture_sessions"

    expert_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    session_type: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="screen",
        index=True,
    )
    status: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="recording",
        index=True,
    )
    duration_seconds: Mapped[int | None] = mapped_column(Integer, nullable=True)
    technologies: Mapped[dict | None] = mapped_column(JSON, nullable=True, default=list)
    recording_url: Mapped[str | None] = mapped_column(String(1024), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    expert: Mapped["User"] = relationship(  # noqa: F821
        "User",
        back_populates="capture_sessions",
        lazy="selectin",
    )
    transcripts: Mapped[list["Transcript"]] = relationship(
        back_populates="session",
        lazy="selectin",
        cascade="all, delete-orphan",
    )
    code_snapshots: Mapped[list["CodeSnapshot"]] = relationship(
        back_populates="session",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the CaptureSession."""
        return f"<CaptureSession(id={self.id}, title={self.title!r}, status={self.status})>"


class Transcript(BaseModel):
    """Transcript of a capture session, possibly with speaker diarization.

    Attributes:
        session_id: The parent capture session.
        content: Full transcript text.
        speaker_labels: JSON mapping of speaker IDs to names.
        timestamps: JSON array of word-level or segment-level timestamps.
        language: Detected language of the transcript.
        word_count: Total number of words in the transcript.
    """

    __tablename__ = "transcripts"

    session_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("capture_sessions.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    content: Mapped[str] = mapped_column(Text, nullable=False)
    speaker_labels: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    timestamps: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    language: Mapped[str] = mapped_column(String(10), default="en")
    word_count: Mapped[int] = mapped_column(Integer, default=0)

    # Relationships
    session: Mapped["CaptureSession"] = relationship(
        back_populates="transcripts",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the Transcript."""
        return f"<Transcript(id={self.id}, session_id={self.session_id}, words={self.word_count})>"


class CodeSnapshot(BaseModel):
    """A snapshot of code captured during a session.

    Attributes:
        session_id: The parent capture session.
        file_path: Path to the file being edited.
        content: The code content at the time of snapshot.
        language: Programming language of the code.
        line_start: Starting line number in the file.
        line_end: Ending line number in the file.
        timestamp: When during the session this snapshot was taken.
    """

    __tablename__ = "code_snapshots"

    session_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("capture_sessions.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    file_path: Mapped[str] = mapped_column(String(1024), nullable=False)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    language: Mapped[str | None] = mapped_column(String(50), nullable=True)
    line_start: Mapped[int | None] = mapped_column(Integer, nullable=True)
    line_end: Mapped[int | None] = mapped_column(Integer, nullable=True)
    timestamp: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    session: Mapped["CaptureSession"] = relationship(
        back_populates="code_snapshots",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the CodeSnapshot."""
        return f"<CodeSnapshot(id={self.id}, file={self.file_path!r})>"
