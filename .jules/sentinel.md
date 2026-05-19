## 2024-05-24 - [Hardcoded JWT Secret Removal]
**Vulnerability:** Found a hardcoded fallback JWT secret ('Akshat@123') in the `jwt.sign` method in `routes/users.js`.
**Learning:** The fallback allowed tokens to be generated securely even if the environment variable `SECRET_KEY` was missing, which compromises security as the fallback secret is checked into source control and publicly visible.
**Prevention:** Always fail securely by refusing to generate JWTs or start the server when a critical security environment variable like `SECRET_KEY` is missing. Do not use default or hardcoded secrets.
