
## 2024-05-18 - Insecure Environment Variable Fallbacks
**Vulnerability:** A hardcoded string was used as a fallback for the SECRET_KEY environment variable when signing and verifying JWT tokens. This meant that if the environment variable was missing or unreadable, the application would silently use the weak hardcoded string, allowing for predictable token forgery and authentication bypass.
**Learning:** Hardcoded fallbacks for cryptographic secrets compromise the security guarantees of the system by relying on public knowledge rather than secret configuration.
**Prevention:** Always validate the presence of critical environment variables (like SECRET_KEY) at runtime or application startup. If missing, fail securely by returning an Internal Server Error (500) and logging a critical alert instead of providing a fallback.
