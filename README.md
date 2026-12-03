# MEDICORE Healthcare Management System

Enterprise-style hospital operations demo built with React, Vite, Material UI, Node.js, Express and PostgreSQL.

> **Demo/education only:** uses fictional synthetic records. Not HIPAA certified, not a medical device, and not suitable for real patient data or clinical decisions. Do not enter real patient information. Public demo credentials are intentionally visible and must never be reused for a real system.

## Deploy on Render

The repository includes `render.yaml` (Render Blueprint). In Render, create a **New + → Blueprint** and connect this repository. Render will configure:
- `medicore-api`: Node/Express API on the Free plan, with `/api/health` health check.
- `medicore-frontend`: React/Vite static site (free).
- `medicore-db`: managed PostgreSQL on the Free plan.

**Free-plan limitations:** the API can spin down after inactivity and take time to wake up. A Free Render Postgres database expires 30 days after creation, has a 1 GB storage limit, and does not include backups. Upgrade the database before expiry if you need to keep it. This setup is for testing/demo only, not production or real patient information. Check Render's current plan limits before deploying.

The API initializes the schema and inserts fictional demo users/records automatically on startup. The database is temporary on the Free plan.

### Demo accounts

All accounts below are fictional. Password for every demo role: `ChangeMe123!`

| Role | Email |
|---|---|
| Administrator | `admin@medicore.demo` |
| Doctor | `doctor@medicore.demo` |
| Nurse | `nurse@medicore.demo` |
| Receptionist | `reception@medicore.demo` |
| Pharmacist | `pharmacy@medicore.demo` |
| Laboratory Technician | `lab@medicore.demo` |

These are public demonstration accounts, not private or secure user accounts. Do not store confidential information in them.

## Run locally

1. Copy `.env.example` to `.env` and replace secrets.
2. Run `docker compose up --build`.
3. Open http://localhost:5173. API health: http://localhost:4000/api/health.
4. Sign in with one of the fictional demo accounts above.

Requires Docker Desktop / Compose v2. Local PostgreSQL initializes from `database/schema.sql` and `database/seed.sql`.

## Structure

`frontend/` React SPA · `backend/` Express REST API · `database/` PostgreSQL schema/seeds · `docs/` architecture/security/API · `tests/` smoke tests.

## Included

Executive dashboard, patients, doctors, appointments, clinical records, pharmacy, lab, billing, users/roles, JWT, bcrypt, RBAC, audit events, Docker Compose, Render Blueprint and GitHub Actions.

Never commit real patient data or secrets. Before any real-world healthcare use, the system would need independent security, clinical, privacy and legal validation, including access-control redesign, MFA/SSO, encryption, immutable audit storage, backup/recovery, retention controls and applicable regulatory compliance.
