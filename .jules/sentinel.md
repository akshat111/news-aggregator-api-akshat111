## 2025-02-23 - Hardcoded Fallback JWT Secret and Sensitive Log Data Leakage
**Vulnerability:** A hardcoded fallback JWT secret ('Akshat@123') was present in `routes/users.js` and would be used if `process.env.SECRET_KEY` was missing. Furthermore, the `middlewares/auth.js` leaked the decoded user object and raw token to application logs.
**Learning:** Hardcoded secrets and logging sensitive data undermine the entire authentication and session management system.
**Prevention:** Use a fail-fast mechanism for missing environment variables, particularly for cryptographic keys. Do not rely on hardcoded fallbacks. Always sanitize application logs to avoid logging tokens or PII.
