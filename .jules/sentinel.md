## 2025-04-10 - Hardcoded Secrets & Sensitive Data Exposure
**Vulnerability:** JWT signing used a hardcoded fallback (`'Akshat@123'`) and `middlewares/auth.js` logged raw tokens and decoded user PII to the console.
**Learning:** Developers often leave hardcoded secrets and debug logs in authentication logic during local development, forgetting to remove them before production, leading to secret and PII exposure.
**Prevention:** Fail fast and securely if environment variables for secrets are missing. Do not provide fallback defaults for critical keys in code. Never log authorization headers, tokens, or decoded authentication payloads.
