## 2026-06-09 - [Hardcoded Secret and Sensitive Logging Fix]
**Vulnerability:** A hardcoded secret fallback was used in the JWT signing process, and sensitive data (tokens and decoded users) was logged in the authentication middleware.
**Learning:** Relying on hardcoded secrets when environment variables fail creates severe vulnerabilities, and logging user data exposes PII in production logs.
**Prevention:** Always implement fail-fast mechanisms for missing secrets and avoid logging any authentication tokens or PII.
