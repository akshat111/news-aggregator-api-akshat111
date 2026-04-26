## 2024-04-26 - Hardcoded Secrets and Tracked `.env`
**Vulnerability:** A fallback hardcoded JWT secret ('Akshat@123') existed in `routes/users.js` and `.env` containing sensitive credentials was tracked in git. Also `jwt.verify` lacked check for undefined secret.
**Learning:** Hardcoded fallback values for secrets undermine the security of environment variables. Tracking `.env` exposes critical credentials in the version control history. Unhandled missing secrets cause server crashes (DoS risk).
**Prevention:** Always fail securely with a 500 error if critical secrets are missing from the environment instead of falling back to insecure defaults. Add `.env` to `.gitignore` from project inception and verify before committing.
