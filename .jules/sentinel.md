## 2024-05-24 - DoS via Type Confusion and Hardcoded Secrets Exposure
**Vulnerability:** Unhandled promise rejections causing server crashes when arrays were passed as passwords to bcrypt in async routes, and a hardcoded JWT secret fallback combined with sensitive logging of tokens.
**Learning:** Calling crypto functions like bcrypt on unvalidated JSON inputs (like arrays) throws synchronous errors that crash Express apps if not caught. Also, relying on fallback hardcoded secrets and logging JWTs exposes critical security controls.
**Prevention:** Always validate `typeof input === 'string'` before passing to crypto functions. Fail fast and securely (500 error) if environment secrets are missing, and never log PII or auth tokens.
