## 2024-05-29 - [CRITICAL] JWT Hardcoded Secret Fallback Removed
**Vulnerability:** A hardcoded secret (`Akshat@123`) was used as a fallback if `process.env.SECRET_KEY` was missing during JWT signing in the login route.
**Learning:** Hardcoded secrets allow attackers to predictably forge authentication tokens if environment variables are misconfigured or missing in certain environments.
**Prevention:** Always fail securely by throwing an internal error if required cryptographic secrets are missing, rather than using insecure fallbacks.
