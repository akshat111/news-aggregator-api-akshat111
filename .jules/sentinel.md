## 2024-05-24 - [Fix hardcoded JWT secret fallback]
**Vulnerability:** A hardcoded secret ('Akshat@123') was used as a fallback for JWT signing if the SECRET_KEY environment variable was missing.
**Learning:** Hardcoded secrets in code can lead to authentication bypass if environment variables are not properly configured in production environments. Developers sometimes add hardcoded secrets as fallbacks for local testing without realizing the production impact.
**Prevention:** Never use hardcoded secrets for cryptographic operations. Application should fail securely during startup or during the operation if required secrets are missing, rather than falling back to weak, hardcoded values.
