## 2024-06-29 - Type Confusion DoS in bcrypt
**Vulnerability:** Node.js Express server crashed unhandled when non-string types (like objects) were passed to `bcrypt.hash()` and `bcrypt.compare()` via request payloads.
**Learning:** `bcrypt` strictly expects strings. Because Express.js 4 doesn't catch unhandled promise rejections by default, allowing Type Confusion to reach `bcrypt` crashes the whole server process.
**Prevention:** Always perform strict `typeof` checks (e.g. `typeof value === 'string'`) and length validations on user inputs before passing them to native libraries or properties, especially sensitive ones like passwords and emails.
