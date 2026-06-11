"""AI Expert Clones endpoints."""

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.core.security import get_current_user

router = APIRouter()


class CloneMessageCreate(BaseModel):
    content: str


@router.get("/")
async def list_clones(current_user: dict = Depends(get_current_user)):
    """List available AI expert clones."""
    return [
        {
            "id": "clone-1",
            "expertId": "exp-1",
            "name": "Jane Morrison AI",
            "specialties": ["COBOL", "DB2", "CICS", "Batch Processing"],
            "knowledgeCoverage": 89,
            "totalConversations": 234,
            "totalMessages": 1456,
            "isActive": True
        }
    ]


@router.post("/{clone_id}/chat")
async def chat_with_clone(
    clone_id: str, message: CloneMessageCreate, current_user: dict = Depends(get_current_user)
):
    """Send a message to an AI expert clone and get a response."""
    return {
        "id": "msg-new",
        "role": "assistant",
        "content": f"I can help with that based on my expertise. {message.content}",
        "confidenceScore": 0.95,
        "citations": []
    }
