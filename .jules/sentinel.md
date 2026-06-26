## 2024-05-18 - Hardcoded JWT Secret Vulnerability
**Vulnerability:** A hardcoded secret (`Akshat@123`) was used as a fallback for JWT signing if `process.env.SECRET_KEY` was missing, and was not validated during JWT verification.
**Learning:** Developers sometimes use insecure fallbacks during development that accidentally make it into production, negating the security of environment variables.
**Prevention:** Implement strict fail-fast validation for critical security configuration variables (like `SECRET_KEY`) at startup or during use, returning a 500 error instead of silently falling back to insecure defaults.
