## 2025-02-14 - Type Confusion DoS with bcrypt
**Vulnerability:** Passing an array or object to bcrypt functions (like `hash` or `compare`) directly from Express `req.body` throws an exception, leading to an unhandled promise rejection that crashes the Node.js server.
**Learning:** `req.body` values coming from JSON payloads are not guaranteed to be strings. When `bcrypt` receives non-string inputs, it synchronously throws an error instead of rejecting the promise, which can crash Express applications lacking global error handlers.
**Prevention:** Always enforce strict type checking (`typeof input === 'string'`) and reasonable maximum lengths on inputs passed to `bcrypt` or other native bindings.
