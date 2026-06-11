# Legacy Wisdom Engine (LWE) — System Specification

Version: 0.1 (Architectural & Deliverable Draft)

Overview
--------
LWE is an enterprise-grade platform to capture, preserve, structure, and operationalize tribal knowledge from retiring experts of legacy enterprise systems. It converts multimodal expert activity into structured, searchable, executable organizational knowledge and AI-ready assets.

Contents (deliverables)
- Complete system architecture
- Database schema (PostgreSQL)
- Knowledge graph schema (Neo4j)
- API specifications (core endpoints)
- Frontend design and pages
- Backend microservices and responsibilities
- AI pipelines (capture→transcribe→extract→embed→store)
- RAG architecture and vector DB design
- Security & governance model
- Deployment architecture (Docker & K8s)
- CI/CD pipeline
- MVP and production roadmaps

1. System Architecture (high level)
----------------------------------

Components (microservices):
- Capture Service: collects screen/video/audio/IDE/terminal telemetry and uploads raw session assets.
- Transcription Service: runs speech-to-text (Whisper or on-prem model), diarization, speaker-id.
- Ingestion Service: segments transcripts + code context, runs NER, extractors, metadata enrichment.
- Embedding Service: computes embeddings (Open-source LLM embedding model / instruction-tuned encoder) and writes vectors to Qdrant (or Weaviate/Pinecone).
- Knowledge Graph Service: updates Neo4j with entities/relationships extracted from sessions and code analysis.
- Code Intelligence Service: static/dynamic analysis for COBOL/JCL/RPG/Fortran/ABAP + modern languages; generates flowcharts, call-graphs.
- RAG Search Service: orchestrates hybrid retrieval (vector + metadata filters), citation scoring, and answer assembly.
- Expert-Clone Service: persona modeling, chain-of-thought preservation, policy enforcement.
- Session Replay Service: stores synchronized video + transcript + code timeline and serves replay UI.
- Auth & Governance Service: SSO, RBAC, audit logs, approvals, versioning.
- Frontend (Next.js): dashboards, session viewer, knowledge explorer, clone chat, training center.
- Orchestration/Event Bus: Kafka or Redis Streams for event-driven updates (capture->ingest->graph->index)

Infrastructure primitives:
- PostgreSQL: primary relational storage for users, sessions, metadata.
- Neo4j: knowledge graph for relationships and reasoning queries.
- Qdrant (recommended): vector store for embeddings and semantic retrieval.
- Redis: caching, rate-limiting, ephemeral session state.
- Object storage: S3-compatible (MinIO or cloud S3) for raw recordings, images, and artifacts.
- Kubernetes: runtime orchestration, autoscaling, secrets management.

2. PostgreSQL Schema (core tables)
---------------------------------

High-level tables (normalized):
- users (id, email, name, role, team_id, created_at, last_login)
- experts (id, user_id, biography, expertise_tags, retirement_date)
- sessions (id, expert_id, title, start_ts, end_ts, source_type, location, metadata)
- recordings (id, session_id, object_url, mime, duration, checksum)
- transcripts (id, session_id, speaker_map, text, segments_json, language, confidence)
- code_snippets (id, session_id, file_path, repo, git_ref, start_line, end_line, snippet_text, language)
- knowledge_objects (id, type, title, body, confidence, source_ref, created_by, created_at)
- incidents (id, session_id, incident_type, severity, description, resolved)
- embeddings_index (id, object_type, object_id, vector_id, vector_meta)
- audit_logs (id, user_id, action, resource_type, resource_id, timestamp, details)

Notes:
- Use JSONB for flexible metadata (segments_json, speaker_map).
- Index frequently queried fields (expert_id, tags, created_at).

3. Neo4j Knowledge Graph Schema
--------------------------------

Node labels:
- :Application {name, version, owner}
- :Module {name, language, repo}
- :Service {name, endpoint, owner}
- :Database {name, engine, connection_meta}
- :Job {name, schedule}
- :Person {user_id, name, role, team}
- :KnowledgeObject {ko_id, type, title, confidence}
- :Incident {id, severity, timestamp, description}

Relationships (examples):
- (Module)-[:DEPENDS_ON]->(Module)
- (Service)-[:USES]->(Database)
- (Person)-[:OWNS]->(Module|Service)
- (KnowledgeObject)-[:REFERENCES]->(Module|Service|Database)
- (Incident)-[:CAUSED_BY]->(Module)
- (KnowledgeObject)-[:FIXES]->(Incident)
- (Person)-[:AUTHORED]->(KnowledgeObject)

Automated updates:
- Ingestion Service writes/merges nodes and relationships on each processed session.

4. API Specifications (core)
----------------------------

Auth & User
- POST /api/v1/auth/login — returns JWT
- GET /api/v1/users/me — user profile

Capture & Sessions
- POST /api/v1/sessions — create session (metadata)
- POST /api/v1/sessions/{id}/upload — upload recording chunk
- GET /api/v1/sessions/{id} — session details and assets

Transcripts & Replay
- GET /api/v1/sessions/{id}/transcript — full transcript with speaker segments
- GET /api/v1/sessions/{id}/replay — session timeline + asset pointers

Knowledge
- POST /api/v1/knowledge — create/update knowledge object
- GET /api/v1/knowledge/{id} — retrieve
- GET /api/v1/knowledge?q= — search (metadata + filters)

Graph
- POST /api/v1/graph/query — run pre-approved Cypher queries
- GET /api/v1/graph/neighbors/{nodeId}

Search / RAG
- POST /api/v1/search — query with context, returns ranked documents + citations
- POST /api/v1/ask — RAG answer generation with provenance

Expert Clone
- POST /api/v1/clones/{expert_id}/chat — conversational interface; input context
- GET /api/v1/clones/{expert_id}/persona — metadata and confidence

Admin
- GET /api/v1/admin/metrics — capture rates, index health
- POST /api/v1/admin/approve-knowledge — gated approval workflow

Security headers, rate limits, audit context required for each request.

5. Frontend Design (pages & key components)
-----------------------------------------

Pages:
- Executive Dashboard — metrics, charts, heatmaps
- Knowledge Explorer — search, timeline, graph visualization
- Session Viewer — video + transcript sync, code timeline, download
- Expert Clone Chat — conversation, citations pane, persona switcher
- Training Center — simulations, scenario runner, scoring
- Admin Console — RBAC, audit logs, system metrics

Key UI components:
- SessionTimeline, TranscriptPane, CodeSyncView, GraphVis (Neo4j canvas), ExpertCard, ModalApproval, RAGAnswerCard

Design System:
- Next.js + TypeScript + Tailwind + ShadCN UI components; dark/light support and accessibility.

6. Backend Services (detailed responsibilities)
---------------------------------------------

- Capture Service: local agents/IDE plugins + browser extension to stream events; chunk uploads; agent health.
- Transcription Service: on-prem Whisper or managed STT; diarization + punctuation; speaker fingerprinting.
- Ingestion Service: segmenter, NER, specialized extractors (business rules, failure modes, workarounds).
- Code Intelligence: parsers for COBOL/JCL/Fortran/ABAP; call-graph builder; data flow analyzer.
- Graph Service: transactional Neo4j writes, conflict resolution, provenance tracking.
- Embedding Service: model management for embedding encoders, batching
- Search/RAG Service: orchestration of retriever+reader, citation assembly, hallucination detection heuristics.
- Clone Service: prompts & context management, persona constraints, safety filters.

Inter-service communication: asynchronous via Kafka/Redis Streams; use protobuf/Avro for event schemas.

7. AI Pipelines
---------------

Capture → Ingest → Knowledge
- 1) Capture raw assets (video/audio/screen/terminal/IDE) with timestamps.
- 2) Transcribe audio using Whisper or private STT; run diarization and speaker-id.
- 3) Extract code snippets by parsing terminal/IDE events; link to repo/file/commit.
- 4) Run NER and specialized extractors (business rules, failure modes, workarounds).
- 5) Run Code Intelligence analyzers for static analysis and call graphs.
- 6) Create/merge KnowledgeObjects and update Neo4j.
- 7) Compute embeddings for segments and store in vector DB.
- 8) Index metadata in Postgres for fast filters.

Model choices:
- STT: Whisper or private ASR with diarization.
- LLMs: Llama4/GPT-5 compatible models for summarize, guided interviews, and persona cloning; local-first allowed.
- Embeddings: Open-source embedding models (e.g., sentence-transformers) or hosted encoders.

8. RAG Architecture
-------------------

Components:
- Vector DB: Qdrant recommended for on-prem/cloud flexibility; supports payload filtering/hybrid search.
- Retriever: hybrid (semantic + lexical). Use metadata filters (system, module, date) + vector similarity.
- Reader: LLM for answer generation with source citations. Enforce token budget and provenance.

Provenance:
- Return top-k source segments with offsets and session ids; each answer must include confidence and citation links back to transcript and recording.

9. Security & Governance
------------------------

Authentication & Authorization:
- SSO (OIDC/SAML) integration
- Role-Based Access Control (RBAC): viewer/editor/reviewer/admin
- Per-resource permissions (sessions, graphs, clones)

Data protection:
- At-rest encryption for object storage & DBs
- TLS in transit
- Key management (KMS)

Compliance & Auditing:
- Audit logs for reads/writes/approvals (immutable store)
- Data retention policies, right-to-be-forgotten workflows for GDPR
- Knowledge approval workflow: draft→review→approved→published

Hallucination & Quality Controls:
- Source citation requirement for generated answers
- Human-in-the-loop approvals for knowledge objects above risk threshold
- Knowledge confidence scoring and expiration/re-validation schedules

10. Deployment Architecture
--------------------------

Environment tiers: dev, staging, production

Core runtime:
- Kubernetes cluster (EKS/GKE/AKS or on-prem k8s)
- Helm charts for each microservice
- Horizontal Pod AutoScaler for CPU/latency-driven services
- Persistent volumes for Postgres/Neo4j and S3-backed storage

Networking:
- Ingress controller with TLS
- Internal service mesh (optional, e.g., Istio or Linkerd) for mTLS and observability

Monitoring & Observability:
- Prometheus + Grafana
- ELK / Loki for logs
- Jaeger for distributed tracing

11. Docker Compose (developer layout)
----------------------------------

Minimal developer docker-compose services:
- postgres, redis, neo4j, qdrant, minio, capture-agent (dev stub), api-gateway, frontend

12. Kubernetes (high-level)
---------------------------

Namespaced manifests for production:
- Deployments, Services, HorizontalPodAutoscalers, Ingresses, ConfigMaps, Secrets
- StatefulSets for DBs if running on-cluster or use managed DBs

13. CI/CD Pipeline
------------------

Suggested GitHub Actions flow:
- PR linting and unit tests
- Build and publish images to registry on merge to main
- Run integration tests in staging cluster
- Run contract tests (API spec + schema validation)
- Promote to production via manual approval

14. MVP Roadmap (3-months focus)
--------------------------------

Goal: Capture→index→retrieve cycle with basic expert-clone.

Phase 0 (Weeks 0-2):
- Project scaffolding, infra prototypes (Postgres, Neo4j, Qdrant), basic Next.js shell.

Phase 1 (Weeks 3-6):
- Capture Service prototype (screen/audio upload), storage to S3, Postgres session metadata.
- Transcription pipeline with Whisper (batch mode).

Phase 2 (Weeks 7-10):
- Ingestion pipeline: transcript segmentation, code snippet linking, basic NER.
- Embeddings pipeline + Qdrant integration.
- Basic RAG endpoint and simple chat UI.

Phase 3 (Weeks 11-12):
- Session viewer with transcript sync and code timeline.
- Simple Expert Clone chat with citation and provenance.
- Security basics (SSO, RBAC prototype), admin metrics.

15. Production Roadmap (12 months)
---------------------------------

Quarter 1:
- Harden capture agents (IDE plugins), real-time STT pipeline, diarization improvements.
- Add Code Intelligence analyzers for COBOL/JCL/ABAP.

Quarter 2:
- Full Knowledge Graph automation and scheduled reconciliation.
- Training Center with scenario generator and scoring.

Quarter 3:
- Compliance and enterprise hardening (SOC2 readiness, encryption KMS, VPC peering).
- Model ops and offline model hosting for LLMs.

Quarter 4:
- Integrations (ITSM, ticketing, monitoring data), advanced auditing, and large-scale performance tuning.

Appendices
---------

A. Example Event Flow (capture -> answer)
1) Capture agent records a troubleshooting session and uploads recording.
2) Transcription Service produces transcript with segments and speaker ids.
3) Ingestion extracts business rules, failure modes and creates KnowledgeObjects.
4) Embedding Service indexes segments into Qdrant.
5) RAG Search retrieves relevant segments and Reader LLM returns an answer citing sessions.

B. Example Neo4j MERGE (pseudocode)
MERGE (p:Person {user_id: $u})
MERGE (m:Module {name: $module})
MERGE (p)-[:OWNS]->(m)

C. Minimal API payload examples
POST /api/v1/sessions
{ "expert_id": "u-123", "title": "Month-end failure walkthrough", "start_ts": "2026-05-10T10:00:00Z" }

POST /api/v1/ask
{ "query": "How to resolve DB2 deadlock on job X?", "context": {"modules": ["payments"], "date_range": "last_2_years" } }

Closing notes
-------------
This document is an architectural blueprint and working deliverable list. I can now:
- Generate concrete schemas (DDL) for Postgres and migration files.
- Create sample Helm charts and a `docker-compose.dev.yml` for local development.
- Scaffold core microservices in `backend/app` with FastAPI endpoints and types.
- Build the Next.js frontend skeleton in `frontend/src/app` with Storybook components.

Which deliverable should I implement next (DDL, Helm charts, FastAPI scaffold, or frontend skeleton)?
