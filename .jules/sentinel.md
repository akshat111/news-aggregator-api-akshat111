## 2025-04-04 - Hardcoded Secret and Data Exposure
**Vulnerability:** JWT authentication used a hardcoded fallback secret (`process.env.SECRET_KEY || 'Akshat@123'`) which could lead to token forgery. Additionally, sensitive data including the raw JWT and decoded user PII (emails) were being output via `console.log` in production logs.
**Learning:** Development convenience features (fallback secrets, verbose logging) often make it into production when environment strictness is not enforced.
**Prevention:** Always fail securely by returning 500 status codes instead of relying on default secrets. Ensure strict rules are in place to prevent PII and authentication tokens from entering log aggregation systems.
