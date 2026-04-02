## 2024-05-18 - [CRITICAL] Hardcoded JWT Secret Fallback Removed
**Vulnerability:** A hardcoded secret (`Akshat@123`) was used as a fallback for JWT signing (`process.env.SECRET_KEY || 'Akshat@123'`) in the `/login` endpoint.
**Learning:** The application prioritized availability (falling back to a default value) over confidentiality and integrity. If the environment variable was accidentally omitted, all tokens generated would be trivially forgeable by anyone with access to the source code, leading to complete account takeover.
**Prevention:** Always fail securely (e.g., return a 500 error and halt execution) when critical cryptographic secrets are missing from the environment. Never include default fallback values for secrets in the codebase.
