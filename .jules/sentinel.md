## 2026-06-10 - Hardcoded Secret in JWT Sign
**Vulnerability:** A hardcoded secret ('Akshat@123') was used as a fallback for JWT signing if process.env.SECRET_KEY was not set.
**Learning:** This is a critical vulnerability that allows attackers to forge JWTs if the environment variable is missing. It likely existed as a developer convenience during testing.
**Prevention:** Never use hardcoded secrets for cryptographic operations. Always fail securely (e.g., return 500) if required environment variables are missing.
