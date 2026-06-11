.PHONY: help up down logs build db-shell neo4j-shell

help:
	@echo "Legacy Wisdom Engine - Development Makefile"
	@echo "------------------------------------------"
	@echo "make up         - Start all services in the background"
	@echo "make down       - Stop all services"
	@echo "make logs       - View logs for all services"
	@echo "make build      - Rebuild all Docker images"
	@echo "make db-shell   - Open PostgreSQL shell"
	@echo "make neo4j-shell- Open Neo4j Cypher shell"
	@echo "make clean      - Stop services and remove volumes (WIPES DATA)"

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

build:
	docker-compose build

db-shell:
	docker-compose exec postgres psql -U lwe_user -d lwe_db

neo4j-shell:
	docker-compose exec neo4j cypher-shell -u neo4j -p lwe_neo4j_password

clean:
	@echo "WARNING: This will wipe all database volumes. Press Ctrl+C to cancel."
	@sleep 3
	docker-compose down -v
