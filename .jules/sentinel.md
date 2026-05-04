## 2026-05-04 - Removed Hardcoded Secret Fallback and Leaky Logging
**Vulnerability:** A hardcoded string 'Akshat@123' was used as a fallback secret in jwt.sign(), and raw JWTs and decoded PII were exposed in console logs in the authentication middleware.
**Learning:** Development logging often leaves behind sensitive data exposures, and inline OR fallbacks for secrets (e.g. process.env.SECRET || 'fallback') severely compromise security if the environment variable fails to load.
**Prevention:** Never provide fallback strings for cryptographic secrets; fail securely instead. Additionally, configure linting rules to prevent console.log in production code, especially in authentication paths.
