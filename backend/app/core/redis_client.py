"""Redis async client management for caching and session storage.

Provides a singleton client class with lifecycle methods and a FastAPI
dependency for injecting the Redis client into route handlers.
"""

from typing import ClassVar

import redis.asyncio as aioredis

from app.core.config import get_settings


class RedisClient:
    """Singleton manager for the async Redis client.

    Call init() during application startup and close() during shutdown.
    Use get_client() to retrieve the active client instance.
    """

    _client: ClassVar[aioredis.Redis | None] = None

    @classmethod
    async def init(cls) -> None:
        """Initialize the async Redis client with the configured URL.

        Creates a connection pool with sensible defaults for the
        application workload.
        """
        settings = get_settings()
        cls._client = aioredis.from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True,
            max_connections=20,
        )

    @classmethod
    async def close(cls) -> None:
        """Close the Redis client and release all connections.

        Should be called during application lifespan shutdown.
        """
        if cls._client is not None:
            await cls._client.close()
            cls._client = None

    @classmethod
    def get_client(cls) -> aioredis.Redis:
        """Return the active Redis client instance.

        Raises:
            RuntimeError: If the client has not been initialized.
        """
        if cls._client is None:
            raise RuntimeError(
                "Redis client not initialized. Call RedisClient.init() first."
            )
        return cls._client


async def get_redis() -> aioredis.Redis:
    """FastAPI dependency that returns the Redis client.

    Unlike database sessions, Redis clients are long-lived and
    connection-pooled, so we return the client directly.
    """
    return RedisClient.get_client()
