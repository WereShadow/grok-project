"""Neo4j async driver management for knowledge graph operations.

Provides a singleton driver class with lifecycle methods and a FastAPI
dependency for injecting Neo4j async sessions into route handlers.
"""

from collections.abc import AsyncGenerator
from typing import ClassVar

from neo4j import AsyncDriver, AsyncGraphDatabase, AsyncSession

from app.core.config import get_settings


class Neo4jDriver:
    """Singleton manager for the Neo4j async driver.

    Call init() during application startup and close() during shutdown.
    Use get_driver() to retrieve the active driver instance.
    """

    _driver: ClassVar[AsyncDriver | None] = None

    @classmethod
    async def init(cls) -> None:
        """Initialize the Neo4j async driver with configured credentials.

        Should be called once during application lifespan startup.
        """
        settings = get_settings()
        cls._driver = AsyncGraphDatabase.driver(
            settings.NEO4J_URI,
            auth=(settings.NEO4J_USER, settings.NEO4J_PASSWORD),
        )

    @classmethod
    async def close(cls) -> None:
        """Close the Neo4j driver and release all resources.

        Should be called during application lifespan shutdown.
        """
        if cls._driver is not None:
            await cls._driver.close()
            cls._driver = None

    @classmethod
    def get_driver(cls) -> AsyncDriver:
        """Return the active Neo4j driver instance.

        Raises:
            RuntimeError: If the driver has not been initialized.
        """
        if cls._driver is None:
            raise RuntimeError(
                "Neo4j driver not initialized. Call Neo4jDriver.init() first."
            )
        return cls._driver


async def get_neo4j_session() -> AsyncGenerator[AsyncSession, None]:
    """FastAPI dependency that yields a Neo4j async session.

    The session is automatically closed after the request completes.
    """
    driver = Neo4jDriver.get_driver()
    async with driver.session() as session:
        yield session
