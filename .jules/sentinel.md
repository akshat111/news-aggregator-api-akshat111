## 2024-05-18 - Hardcoded JWT Secret Fallback Removed
**Vulnerability:** A hardcoded secret (`'Akshat@123'`) was used as a fallback for JWT signing if the `SECRET_KEY` environment variable was missing.
**Learning:** Hardcoded default secrets are extremely dangerous because they can be easily discovered in source code repositories, allowing attackers to forge valid JWT tokens and bypass authentication completely if the server fails to load the environment variable. It violates the "fail-closed" security principle.
**Prevention:** Never use hardcoded fallbacks for cryptographic secrets. If a required secret is missing, the application should fail securely (e.g., throwing an error or refusing to start) rather than quietly falling back to an insecure state.
