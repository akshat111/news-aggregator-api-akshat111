## 2025-03-05 - Hardcoded JWT Secret Key Fallback
**Vulnerability:** A hardcoded secret ('Akshat@123') was used as a fallback for `process.env.SECRET_KEY` when signing JSON Web Tokens in `routes/users.js`.
**Learning:** Hardcoding cryptographic secrets in source code allows anyone with access to the code to forge authentication tokens. Fallbacks for critical secrets should fail securely rather than defaulting to a known value.
**Prevention:** Always require secrets to be injected via environment variables and fail loudly and securely (e.g., return a 500 status and log an error) if they are missing.
