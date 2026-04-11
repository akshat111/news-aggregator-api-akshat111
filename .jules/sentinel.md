## 2025-04-11 - Removed Hardcoded Secret Fallback
**Vulnerability:** A hardcoded secret (`'Akshat@123'`) was used as a fallback for JWT signing if `process.env.SECRET_KEY` was missing. Additionally, missing secret key errors were unhandled in auth middleware.
**Learning:** Hardcoded fallbacks undermine the security guarantee of environment variables and can lead to the silent deployment of insecure configurations where all environments share the same secret key.
**Prevention:** Remove fallback values. Implement explicit checks for required security-related environment variables and fail securely (e.g., HTTP 500) if they are missing.
