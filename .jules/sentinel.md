## 2024-05-24 - Hardcoded JWT Secret Key with Fallback
**Vulnerability:** A hardcoded secret ('Akshat@123') was used as a fallback for signing JWT tokens if `process.env.SECRET_KEY` was missing in `routes/users.js`.
**Learning:** This exposes the application to token forgery attacks, as attackers could generate valid tokens if they knew the fallback key or could guess it. Fallbacks for critical secrets in code negate the purpose of environment variables.
**Prevention:** Never use hardcoded secrets or fallbacks for sensitive keys like JWT secrets. Always enforce the presence of these environment variables during application startup or before use, and fail securely if they are missing.
