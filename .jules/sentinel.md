
## 2025-05-14 - Removed hardcoded SECRET_KEY and enforced string type checks
**Vulnerability:** The application used a hardcoded fallback string (`'Akshat@123'`) for its JWT signature if `process.env.SECRET_KEY` was missing, meaning that any instance missing the environment variable would share the same easily-discoverable key. Additionally, the signup and login endpoints did not enforce string types, creating a Type Confusion DoS vulnerability in bcrypt.
**Learning:** These vulnerabilities originated from a lack of strict environment variable validation at startup and missing input sanitization for incoming requests.
**Prevention:** Remove fallback secrets; instead, enforce required environment variables at runtime and fail securely if missing. Also, implement strict type checking `typeof field === 'string'` for any user input passed to cryptographic functions like bcrypt.
