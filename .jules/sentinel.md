## 2026-07-02 - Prevent Hardcoded Secret Fallback and Token Leaks
**Vulnerability:** JWT signing used a hardcoded fallback secret ('Akshat@123') and the auth middleware logged raw tokens and decoded user payloads.
**Learning:** Fallback secrets defeat the purpose of environment variables and create critical vulnerabilities if the environment is misconfigured. Logging authentication tokens exposes them to anyone with log access.
**Prevention:** Implement a fail-fast mechanism that requires the secret to be set in the environment and returns a 500 error if missing. Never log authentication tokens or sensitive decoded payloads.
