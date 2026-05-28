## 2024-05-28 - Hardcoded JWT Secret Fallback Removed
**Vulnerability:** A hardcoded fallback value ('Akshat@123') was used for the JWT `SECRET_KEY` in `routes/users.js` when the environment variable was not set.
**Learning:** Providing a fallback for cryptographic keys completely undermines the security of the application by ensuring all deployments without explicitly configured secrets share the same easily guessable key, leading to authentication bypass.
**Prevention:** Never use fallback values for cryptographic keys or secrets. Always fail-fast (e.g., return a 500 status code and halt operation) if essential security configuration like `SECRET_KEY` is missing from the environment.
