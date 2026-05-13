## 2024-05-18 - [Exposed Sensitive Data in Logs]
**Vulnerability:** Raw JWT tokens and decoded user payloads (PII) were being logged to the console in the authentication middleware and cache generation logic.
**Learning:** Development debugging statements often leak into production environments, leading to unintended exposure of sensitive credentials and PII.
**Prevention:** Strictly enforce a policy against logging authentication tokens, passwords, and PII. Implement automated linting rules (e.g., eslint-plugin-security) or pre-commit hooks to detect and reject commits containing such logs.
