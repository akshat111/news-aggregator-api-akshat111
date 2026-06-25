## 2024-05-24 - Express unhandled promise rejection DoS via bcrypt Type Confusion
**Vulnerability:** Unauthenticated Denial of Service (DoS) where an attacker can crash the server by passing a JSON object instead of a string for the password field during signup or login.
**Learning:** Express 4.x doesn't catch asynchronous unhandled promise rejections. When `bcrypt.hash` or `bcrypt.compare` receives an object, it throws synchronously/asynchronously, bypassing Express error handlers and crashing the Node.js process.
**Prevention:** Strictly enforce `typeof === 'string'` validation and enforce maximum length limits on all string inputs before passing them to cryptographic functions.
