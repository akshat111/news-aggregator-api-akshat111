## 2025-04-24 - [Remove Hardcoded JWT Secret Key Fallback]
**Vulnerability:** A hardcoded secret ('Akshat@123') was being used as a fallback if the `SECRET_KEY` environment variable was not defined during JWT token generation (`jwt.sign`) in `routes/users.js`.
**Learning:** Hardcoded secrets present a critical vulnerability because an attacker could extract the source code or use the default open-source credentials to mint arbitrary valid JWT tokens and hijack any user session.
**Prevention:** Always rely on secure environment variables for sensitive cryptographic keys, and ensure the application gracefully fails to start or returns an error response (e.g., 500 Internal Server Error) if required keys are missing, rather than resorting to predictable hardcoded fallbacks.
