# Security and privacy
- Synthetic data only. Do not upload real patient information.
- Rotate demo credentials and replace all secrets before deployment.
- Use HTTPS and strict trusted-origin configuration.
- Use a managed secrets vault; never commit .env files.
- Add MFA/SSO, token revocation and short-lived sessions.
- Add strict schema validation and field-level authorization for each module.
- Restrict database permissions; encrypt storage, backups and transport.
- Protect audit logs against tampering and define retention.
- Run dependency scanning, threat modelling and independent penetration tests.
- Obtain qualified legal, privacy, security and clinical review.

This repository does not claim HIPAA compliance.
