## 2024-05-24 - DoS via Type Confusion in bcrypt
**Vulnerability:** Sending an object (e.g. `{ "$gt": "" }` or `{ "length": 10 }`) for the password field to the signup endpoint crashes the server because `bcrypt.hash` expects a string or buffer.
**Learning:** Type validation is critical before passing user input to internal APIs, especially when those APIs do not throw catchable async errors or when using older Express versions that don't catch unhandled rejections automatically.
**Prevention:** Strictly enforce `typeof === 'string'` for all string fields (`name`, `email`, `password`) in `req.body` during authentication and registration to prevent type confusion vulnerabilities.
