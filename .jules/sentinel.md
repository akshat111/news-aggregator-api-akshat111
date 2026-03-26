## 2024-05-24 - [Hardcoded JWT Secret Fallback]
**Vulnerability:** A hardcoded string `'Akshat@123'` was being used as a fallback for `process.env.SECRET_KEY` during JWT token signing in `routes/users.js`.
**Learning:** Developers often include hardcoded secrets as fallbacks during local development to avoid `.env` setup friction, but these can easily leak into production if the environment variable is accidentally missing, silently compromising all generated tokens.
**Prevention:** Never use hardcoded fallbacks for cryptographic keys. Explicitly validate the presence of required environment variables like `SECRET_KEY` at startup or before use, and fail securely (e.g., return a 500 Internal Server Error) if they are missing.
