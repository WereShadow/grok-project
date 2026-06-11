"""Knowledge Graph endpoints (Neo4j)."""

from fastapi import APIRouter, Depends

from app.core.security import get_current_user

router = APIRouter()


@router.get("/")
async def get_full_graph(current_user: dict = Depends(get_current_user)):
    """Get the full knowledge graph (nodes and links) for visualization."""
    return {
        "nodes": [
            {"id": "sys-1", "label": "Core Banking", "type": "system", "group": "systems", "val": 20, "color": "#6366f1"},
            {"id": "exp-g1", "label": "Jane Morrison", "type": "expert", "group": "experts", "val": 12, "color": "#10b981"},
            {"id": "kb-1", "label": "Month-End Close", "type": "knowledge", "group": "knowledge", "val": 7, "color": "#f59e0b"}
        ],
        "links": [
            {"source": "exp-g1", "target": "sys-1", "label": "OWNS", "type": "OWNS"},
            {"source": "exp-g1", "target": "kb-1", "label": "AUTHORED", "type": "AUTHORED"},
        ]
    }


@router.get("/subgraph/{node_id}")
async def get_node_subgraph(node_id: str, depth: int = 1, current_user: dict = Depends(get_current_user)):
    """Get a subgraph centered around a specific node up to a certain depth."""
    return {
        "nodes": [
            {"id": node_id, "label": "Selected Node", "type": "system", "val": 15, "color": "#6366f1"}
        ],
        "links": []
    }
