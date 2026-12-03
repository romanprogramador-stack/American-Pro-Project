# MEDICORE Healthcare Management System

Enterprise-style hospital operations demo built with React, Vite, Material UI, Node.js, Express and PostgreSQL.

> **Demo/education only:** uses synthetic data. Not HIPAA certified, not a medical device, and not suitable for real patient data or clinical decisions. Production use requires independent clinical, security, privacy and legal validation.

## Run
1. Copy `.env.example` to `.env` and replace secrets.
2. Run `docker compose up --build`.
3. Open http://localhost:5173. API health: http://localhost:4000/api/health.
4. Demo login: `admin@medicore.demo` / `ChangeMe123!` (change immediately).

Requires Docker Desktop / Compose v2. PostgreSQL initializes from `database/schema.sql` and `database/seed.sql`.

## Structure
`frontend/` React SPA · `backend/` Express REST API · `database/` PostgreSQL schema/seeds · `docs/` architecture/security/API · `tests/` smoke tests.

## Included
Executive dashboard, patients, doctors, appointments, clinical records, pharmacy, lab, billing, users/roles, JWT, bcrypt, RBAC, audit events, Docker Compose and GitHub Actions.

Never commit real patient data or secrets. Before production add MFA/SSO, field-level permissions, TLS, encryption, immutable audit storage, managed secrets, backup/recovery, retention controls, accessibility and compliance review.