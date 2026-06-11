"""Expert clone models for AI-driven conversational knowledge access.

These models support creating AI clones of experts that can answer
questions based on the captured knowledge, with conversation history
and citation tracking.
"""

import uuid

from sqlalchemy import Float, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import BaseModel


class ExpertClone(BaseModel):
    """An AI clone of an expert built from their captured knowledge.

    Attributes:
        expert_id: The original expert this clone represents.
        name: Display name of the clone.
        avatar_url: URL to the clone's avatar image.
        specialties: JSON array of the clone's specialty areas.
        knowledge_coverage: Percentage of expert's knowledge captured (0.0-1.0).
        personality_traits: JSON object describing communication style.
        is_active: Whether the clone is available for conversations.
        total_conversations: Number of conversations held.
        total_messages: Total messages exchanged.
    """

    __tablename__ = "expert_clones"

    expert_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    avatar_url: Mapped[str | None] = mapped_column(String(512), nullable=True)
    specialties: Mapped[dict | None] = mapped_column(JSON, nullable=True, default=list)
    knowledge_coverage: Mapped[float] = mapped_column(Float, default=0.0)
    personality_traits: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    is_active: Mapped[bool] = mapped_column(default=True, server_default="true")
    total_conversations: Mapped[int] = mapped_column(Integer, default=0)
    total_messages: Mapped[int] = mapped_column(Integer, default=0)

    # Relationships
    conversations: Mapped[list["CloneConversation"]] = relationship(
        back_populates="clone",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the ExpertClone."""
        return f"<ExpertClone(id={self.id}, name={self.name!r})>"


class CloneConversation(BaseModel):
    """A conversation between a user and an expert clone.

    Attributes:
        clone_id: The expert clone in this conversation.
        user_id: The user interacting with the clone.
        title: Conversation title, auto-generated from first message.
        message_count: Number of messages in the conversation.
    """

    __tablename__ = "clone_conversations"

    clone_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("expert_clones.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(500), default="New Conversation")
    message_count: Mapped[int] = mapped_column(Integer, default=0)

    # Relationships
    clone: Mapped["ExpertClone"] = relationship(
        back_populates="conversations",
        lazy="selectin",
    )
    messages: Mapped[list["CloneMessage"]] = relationship(
        back_populates="conversation",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        """Return a string representation of the CloneConversation."""
        return f"<CloneConversation(id={self.id}, title={self.title!r})>"


class CloneMessage(BaseModel):
    """A single message in a clone conversation.

    Attributes:
        conversation_id: The parent conversation.
        role: Message sender role ('user' or 'assistant').
        content: Message text content.
        citations: JSON array of knowledge sources cited.
        confidence_score: AI confidence in the response accuracy.
    """

    __tablename__ = "clone_messages"

    conversation_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("clone_conversations.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    role: Mapped[str] = mapped_column(String(20), nullable=False)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    citations: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    confidence_score: Mapped[float | None] = mapped_column(Float, nullable=True)

    # Relationships
    conversation: Mapped["CloneConversation"] = relationship(
        back_populates="messages",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        """Return a string representation of the CloneMessage."""
        return f"<CloneMessage(id={self.id}, role={self.role})>"
