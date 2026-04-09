## 2024-04-10 - Hardcoded JWT Secret Removed
**Vulnerability:** A hardcoded secret ('Akshat@123') was used as a fallback for signing JWTs in `routes/users.js`.
**Learning:** Fallback secrets can result in predictable JWT token generation if the environment variable is missing, allowing attackers to forge tokens.
**Prevention:** Enforce environment variable presence (`process.env.SECRET_KEY`) for sensitive configurations and return a secure 500 error if they are missing.
