# Architecture
React/Vite SPA communicates with an Express REST API. Express validates JWT sessions, checks role permissions, writes audit events and queries PostgreSQL using parameterized values. Docker Compose provides a local development environment.

## Layers
- Frontend: navigation, presentation, form state and API client.
- Backend: authentication, role checks, resource registry, REST endpoints and audit events.
- Database: relational constraints, foreign keys and indexes.
- CI: frontend production build and backend syntax check.

## Production gaps
This starter is not a clinical information system ready for deployment. Add formal threat modelling, field-level access controls, MFA/SSO, secure session revocation, encryption, immutable audit logs, managed secrets, backup/recovery tests, monitoring, accessibility review and clinical validation.
