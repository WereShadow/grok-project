# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 1.x.x   | ✅ Active support  |
| < 1.0   | ❌ No support      |

## Reporting a Vulnerability

We take the security of Legacy Wisdom Engine seriously. If you discover a security vulnerability, please report it responsibly.

### How to Report

**Please do NOT open a public GitHub issue for security vulnerabilities.**

Instead, please send an email to: **security@lwe-platform.io**

Include the following information:

1. **Description** of the vulnerability
2. **Steps to reproduce** the issue
3. **Impact assessment** — what could an attacker achieve?
4. **Suggested fix** (if you have one)
5. **Your contact information** for follow-up

### What to Expect

| Timeline | Action |
|----------|--------|
| **24 hours** | Acknowledgment of your report |
| **72 hours** | Initial assessment and severity classification |
| **7 days** | Detailed response with remediation plan |
| **30 days** | Fix deployed (for critical/high severity) |
| **90 days** | Public disclosure (coordinated with reporter) |

### Severity Levels

| Level | Description | Response Time |
|-------|-------------|---------------|
| **Critical** | Remote code execution, data breach | 24 hours |
| **High** | Authentication bypass, privilege escalation | 72 hours |
| **Medium** | XSS, CSRF, information disclosure | 7 days |
| **Low** | Minor issues, hardening improvements | 30 days |

## Security Measures

### Authentication & Authorization
- JWT-based authentication with short-lived access tokens
- Refresh token rotation
- Role-Based Access Control (RBAC)
- Rate limiting on authentication endpoints
- Account lockout after failed attempts

### Data Protection
- Encryption at rest (AES-256)
- Encryption in transit (TLS 1.3)
- Sensitive data hashing (bcrypt for passwords)
- Input validation and sanitization
- SQL injection prevention via parameterized queries

### Infrastructure
- Non-root container execution
- Network segmentation
- Security headers (CSP, HSTS, X-Frame-Options)
- Dependency vulnerability scanning
- Regular security audits

### Compliance
- GDPR data handling procedures
- SOC2 Type II controls
- ISO 27001 alignment
- Comprehensive audit logging
- Data retention policies

## Bug Bounty

We currently do not have a formal bug bounty program, but we deeply appreciate security researchers who responsibly disclose vulnerabilities. Contributors will be acknowledged in our security hall of fame (with permission).

## Security Updates

Security advisories are published via:
- [GitHub Security Advisories](https://github.com/your-org/legacy-wisdom-engine/security/advisories)
- Email notifications to registered administrators
- Release notes for patched versions

---

Thank you for helping keep Legacy Wisdom Engine and its users safe! 🛡️
