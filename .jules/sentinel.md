
## 2024-06-01 - Prevent Type Confusion DoS in User Inputs
**Vulnerability:** The application was passing unvalidated user input objects (e.g., `password: { $gt: "" }` or `password: { length: 10, value: "hax" }`) to `bcrypt.hash` and `bcrypt.compare`.
**Learning:** `bcrypt` expects strings or Buffers for its operations. When it receives an object without a strict string check, it throws a synchronous Error ("data must be a string or Buffer"). In an Express application without global error handlers for synchronous code or async wrappers, this unhandled exception crashes the entire server, creating a Denial of Service (DoS) vulnerability.
**Prevention:** Always enforce strict type checking (`typeof value === 'string'`) and length limits on all user-supplied data, especially before passing it to native bindings or crypto libraries like `bcrypt`.

## 2024-06-01 - Fail-Fast on Missing Secrets
**Vulnerability:** The application had a fallback mechanism for JWT signing (`process.env.SECRET_KEY || 'Akshat@123'`) if the secret key was not provided in the environment.
**Learning:** Hardcoded fallback secrets in production code mean that if configuration injection fails, the application remains functionally "up" but is completely compromised cryptographically, allowing attackers to forge tokens using the known fallback.
**Prevention:** Fail securely. If critical configuration like `SECRET_KEY` is missing, the application must refuse to issue tokens (e.g., return a 500 status) or refuse to start entirely, rather than silently falling back to insecure defaults.

## 2024-06-01 - Prevent Information Exposure in Auth Middleware
**Vulnerability:** The `authenticationToken` middleware was logging sensitive information, specifically the raw JWT `token` and the `decoded user` object to the console.
**Learning:** While useful for development debugging, leaving `console.log` statements for sensitive data in production paths creates an information exposure vulnerability. These logs could be ingested by centralized logging systems, exposing user tokens and PII to unauthorized personnel or attackers who gain access to the logs.
**Prevention:** Never log sensitive authentication tokens, passwords, or decoded user objects. If debugging is necessary, use a structured logging approach with redaction capabilities and remove temporary console logs before code review.
