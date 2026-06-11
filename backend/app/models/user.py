"""User, Role, and UserRole association models.

Defines the user identity model with profile fields, authentication
data, and role-based access control through a many-to-many association.
"""

import uuid
from datetime import datetime

from sqlalchemy import JSON, Boolean, DateTime, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base, BaseModel


class UserRole(Base):
    """Association table linking users to roles (many-to-many)."""

    __tablename__ = "user_roles"

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        primary_key=True,
    )
    role_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("roles.id", ondelete="CASCADE"),
        primary_key=True,
    )
    assigned_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=func.now(),
        server_default=func.now(),
    )


class User(BaseModel):
    """User account model with profile and authentication data.

    Attributes:
        email: Unique email address used for login.
        full_name: Display name for the user.
        hashed_password: Bcrypt-hashed password.
        is_active: Whether the account is active.
        is_superuser: Whether the user has superuser privileges.
        role: Primary role string (admin, expert, user, viewer).
        department: Organizational department.
        avatar_url: URL to the user's profile image.
        last_login: Timestamp of the last successful login.
    """

    __tablename__ = "users"

    email: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        index=True,
        nullable=False,
    )
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default="true")
    is_superuser: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    role: Mapped[str] = mapped_column(String(50), default="user", server_default="user")
    department: Mapped[str | None] = mapped_column(String(255), nullable=True)
    avatar_url: Mapped[str | None] = mapped_column(String(512), nullable=True)
    last_login: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships
    roles: Mapped[list["Role"]] = relationship(
        secondary="user_roles",
        back_populates="users",
        lazy="selectin",
    )
    knowledge_articles: Mapped[list] = relationship(
        "KnowledgeArticle",
        back_populates="expert",
        lazy="selectin",
    )
    capture_sessions: Mapped[list] = relationship(
        "CaptureSession",
        back_populates="expert",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the User."""
        return f"<User(id={self.id}, email={self.email}, role={self.role})>"


class Role(BaseModel):
    """Role model for RBAC.

    Attributes:
        name: Unique role name (e.g., 'admin', 'expert', 'user').
        description: Human-readable description of the role.
        permissions: JSON list of permission strings.
    """

    __tablename__ = "roles"

    name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False, index=True)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    permissions: Mapped[dict | None] = mapped_column(JSON, nullable=True, default=list)

    # Relationships
    users: Mapped[list["User"]] = relationship(
        secondary="user_roles",
        back_populates="roles",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the Role."""
        return f"<Role(id={self.id}, name={self.name})>"
