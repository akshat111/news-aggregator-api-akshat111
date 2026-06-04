
## $(date +%Y-%m-%d) - Hardcoded JWT Secret Fallback
**Vulnerability:** A hardcoded secret (`'Akshat@123'`) was used as a fallback if `process.env.SECRET_KEY` was undefined during JWT token generation (`jwt.sign`) in `/users/login`.
**Learning:** This fallback was likely added for convenience during development, but failing to remove it in production allows attackers to spoof valid JWT tokens using the hardcoded secret if the environment is misconfigured.
**Prevention:** Implement fail-fast logic for critical secrets. If `process.env.SECRET_KEY` is undefined, the application should log the error and refuse to start or return a 500 error instead of falling back to a known value.
