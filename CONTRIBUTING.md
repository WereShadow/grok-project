# Contributing to Legacy Wisdom Engine

Thank you for your interest in contributing to the Legacy Wisdom Engine! This document provides guidelines and information for contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Messages](#commit-messages)
- [Reporting Bugs](#reporting-bugs)
- [Requesting Features](#requesting-features)

## Code of Conduct

This project adheres to our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to [conduct@lwe-platform.io](mailto:conduct@lwe-platform.io).

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR-USERNAME/legacy-wisdom-engine.git
   cd legacy-wisdom-engine
   ```
3. **Add upstream** remote:
   ```bash
   git remote add upstream https://github.com/your-org/legacy-wisdom-engine.git
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

### Prerequisites

- Docker & Docker Compose v2+
- Node.js 20+
- Python 3.12+
- Git

### Frontend Development

```bash
cd frontend
npm install
npm run dev
```

### Backend Development

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Full Stack (Docker)

```bash
cp .env.example .env
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

## How to Contribute

### Types of Contributions

- 🐛 **Bug Fixes** — Fix issues and improve stability
- ✨ **Features** — Add new functionality
- 📝 **Documentation** — Improve docs, add examples
- 🧪 **Tests** — Add or improve test coverage
- 🎨 **UI/UX** — Improve the user interface
- ♻️ **Refactoring** — Improve code quality without changing behavior
- 🌐 **Translations** — Translate the interface

### Before You Start

1. Check existing [Issues](https://github.com/your-org/legacy-wisdom-engine/issues) to avoid duplicate work
2. For major changes, open an issue first to discuss the approach
3. For small fixes, you can directly submit a pull request

## Pull Request Process

1. **Update your fork** with the latest upstream changes:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Make your changes** in a feature branch

3. **Run the tests**:
   ```bash
   # Frontend
   cd frontend && npm run lint && npm run type-check && npm run build

   # Backend
   cd backend && pytest tests/ -v
   ```

4. **Commit** your changes following our [commit message guidelines](#commit-messages)

5. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request** against `main`

7. **Fill out the PR template** completely

8. **Address review feedback** promptly

### PR Requirements

- [ ] All CI checks pass
- [ ] Code follows project coding standards
- [ ] New features include tests
- [ ] Documentation is updated
- [ ] No merge conflicts with `main`

## Coding Standards

### Frontend (TypeScript/React)

- Use TypeScript strict mode
- Follow the existing component patterns
- Use ShadCN UI components where possible
- Add proper TypeScript types (no `any`)
- Use `"use client"` only when necessary
- Keep components focused and composable
- Use Framer Motion for animations

### Backend (Python/FastAPI)

- Follow PEP 8 style guidelines
- Use type hints on all functions
- Write docstrings for public functions/classes
- Use async patterns consistently
- Separate concerns: Router → Service → Repository
- Write Pydantic schemas for all request/response payloads
- Handle errors with proper HTTP status codes

### General

- Keep files focused and under 300 lines when possible
- Write self-documenting code with clear naming
- Add comments only for non-obvious logic
- Use meaningful variable and function names

## Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Code style (formatting, semicolons, etc.) |
| `refactor` | Code refactoring |
| `perf` | Performance improvements |
| `test` | Adding or updating tests |
| `build` | Build system changes |
| `ci` | CI/CD changes |
| `chore` | Maintenance tasks |

### Examples

```
feat(dashboard): add retirement risk timeline chart
fix(auth): resolve token refresh race condition
docs(api): add code intelligence endpoint examples
test(clone): add unit tests for chat service
```

## Reporting Bugs

Use the [Bug Report](https://github.com/your-org/legacy-wisdom-engine/issues/new?template=bug_report.yml) template and include:

- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, versions)

## Requesting Features

Use the [Feature Request](https://github.com/your-org/legacy-wisdom-engine/issues/new?template=feature_request.yml) template and include:

- Clear description of the feature
- Use case and motivation
- Proposed solution (if any)
- Alternative approaches considered

---

## 📬 Questions?

- Open a [Discussion](https://github.com/your-org/legacy-wisdom-engine/discussions) for general questions
- Join our community chat for real-time discussion
- Check the [documentation](docs/) for guides and references

**Thank you for helping make Legacy Wisdom Engine better!** 🎉
