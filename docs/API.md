# REST API
Base path: `/api`. All routes except `GET /health` and `POST /auth/login` require `Authorization: Bearer <JWT>`.

- `GET /health` — API and database check
- `POST /auth/login` — { email, password }
- `GET /auth/me` — current account
- `GET /dashboard` — operational KPIs
- `GET /:resource?search=&limit=50&offset=0` — list records
- `POST /:resource` — create record
- `PATCH /:resource/:id` — update record
- `DELETE /:resource/:id` — administrator-only delete

Resources: patients, doctors, appointments, clinical_records, medications, prescriptions, lab_tests, invoices, payments and users. Access is restricted by role in `backend/src/resources.js`. Only registered fields are accepted.
