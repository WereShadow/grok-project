"""Code intelligence models for repository analysis and dependency mapping.

These models track code repositories, their analyses, and the
dependency relationships discovered within them.
"""

import uuid
from datetime import datetime

from sqlalchemy import DateTime, Float, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class CodeRepository(BaseModel):
    """A code repository registered for analysis.

    Attributes:
        name: Repository name.
        description: Description of the repository.
        url: Git URL or local path.
        language: Primary programming language.
        total_files: Number of files in the repository.
        total_lines: Total lines of code.
        last_analyzed_at: When the last analysis was run.
    """

    __tablename__ = "code_repositories"

    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    url: Mapped[str] = mapped_column(String(1024), nullable=False)
    language: Mapped[str | None] = mapped_column(String(50), nullable=True)
    total_files: Mapped[int] = mapped_column(Integer, default=0)
    total_lines: Mapped[int] = mapped_column(Integer, default=0)
    last_analyzed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    analyses: Mapped[list["CodeAnalysis"]] = relationship(
        back_populates="repository",
        lazy="selectin",
        cascade="all, delete-orphan",
    )
    dependency_maps: Mapped[list["DependencyMap"]] = relationship(
        back_populates="repository",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the CodeRepository."""
        return f"<CodeRepository(id={self.id}, name={self.name!r})>"


class CodeAnalysis(BaseModel):
    """Results of a code analysis run on a repository.

    Attributes:
        repository_id: The repository that was analyzed.
        analysis_type: Type of analysis performed.
        status: Current status of the analysis.
        results: JSON object with detailed analysis results.
        findings_count: Number of findings in this analysis.
        completed_at: When the analysis finished.
    """

    __tablename__ = "code_analyses"

    repository_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("code_repositories.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    analysis_type: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
        index=True,
    )
    status: Mapped[str] = mapped_column(
        String(20),
        default="pending",
        server_default="pending",
    )
    results: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    findings_count: Mapped[int] = mapped_column(Integer, default=0)
    completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    repository: Mapped["CodeRepository"] = relationship(
        back_populates="analyses",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the CodeAnalysis."""
        return (
            f"<CodeAnalysis(id={self.id}, type={self.analysis_type}, status={self.status})>"
        )


class DependencyMap(BaseModel):
    """A dependency relationship between files in a repository.

    Attributes:
        repository_id: The repository containing the files.
        source_file: The file that depends on the target.
        target_file: The file being depended upon.
        dependency_type: Type of dependency (import, inheritance, call, etc.).
        strength: Strength of the dependency coupling (0.0-1.0).
    """

    __tablename__ = "dependency_maps"

    repository_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("code_repositories.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    source_file: Mapped[str] = mapped_column(String(1024), nullable=False)
    target_file: Mapped[str] = mapped_column(String(1024), nullable=False)
    dependency_type: Mapped[str] = mapped_column(String(50), nullable=False)
    strength: Mapped[float] = mapped_column(Float, default=0.5)

    # Relationships
    repository: Mapped["CodeRepository"] = relationship(
        back_populates="dependency_maps",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the DependencyMap."""
        return (
            f"<DependencyMap(source={self.source_file!r} -> target={self.target_file!r})>"
        )
