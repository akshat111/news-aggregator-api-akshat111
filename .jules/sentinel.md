
## 2024-05-31 - PII Leakage in Auth Middleware and Hardcoded Secret Fallback
**Vulnerability:** The application was logging the decoded user object and the JWT token in `middlewares/auth.js`, leading to potential PII leakage. Also, there was a hardcoded fallback (`'Akshat@123'`) for `process.env.SECRET_KEY` in `routes/users.js` which could lead to unauthorized token generation if the environment variable was missing.
**Learning:** Hardcoded secrets as fallbacks are a severe security risk. The `SECRET_KEY` should be treated as a required configuration parameter and the app should fail fast if it's missing rather than falling back to a known value. Additionally, logging sensitive info like JWTs and PII should be strictly avoided.
**Prevention:** Implement checks for required environment variables (like `SECRET_KEY`) early in the application lifecycle and fail if they are missing. Use a robust logging strategy that masks or excludes sensitive data like tokens and PII.
