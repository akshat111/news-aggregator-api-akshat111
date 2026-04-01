## 2024-05-24 - Fixed Hardcoded JWT Secret Fallback
**Vulnerability:** The application was silently falling back to a hardcoded JWT secret (`'Akshat@123'`) in `routes/users.js` during user login if the `SECRET_KEY` environment variable was missing.
**Learning:** This existed to ensure the app could continue running if misconfigured, prioritizing availability over security and exposing all issued tokens to immediate compromise.
**Prevention:** Always fail securely by refusing to start or authenticate when critical secrets are missing. Never hardcode secrets in source code, even as fallbacks.