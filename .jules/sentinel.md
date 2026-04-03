## 2024-05-24 - Sensitive Data Exposure in Logs and Hardcoded Secret Fallback
**Vulnerability:** The application exposed raw JWTs and decoded PII (user objects) directly to standard output via `console.log` during authentication. Additionally, JWT signing utilized a hardcoded fallback secret (`Akshat@123`).
**Learning:** Debugging statements left in production code often leak sensitive authentication artifacts. Hardcoded fallback secrets, originally intended for developer convenience, compromise token integrity across environments.
**Prevention:** Strictly prohibit logging of authentication tokens and decoded user payloads. Enforce fail-secure behavior by explicitly verifying the presence of critical environment variables (like `SECRET_KEY`) and halting execution if they are missing.
