
## 2024-11-23 - Type Confusion Denial of Service via bcrypt
**Vulnerability:** A Type Confusion Denial of Service vulnerability in the `/users/signup` and `/users/login` endpoints where `bcrypt.hash` and `bcrypt.compare` are passed JSON object inputs instead of strings.
**Learning:** In Express.js 4.x, unhandled promise rejections or synchronous errors in async routes cause the entire Node process to crash. `bcrypt` expects strings or buffers, and when given an object (like `{ "$gt": "" }`), it throws a synchronous error. Due to a lack of strict type checking, this crashes the application.
**Prevention:** Always enforce strict type validation (`typeof value === 'string'`) and reasonable length limits for inputs handled by native or crypto libraries before passing them down.
