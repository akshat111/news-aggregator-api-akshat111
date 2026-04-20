
## 2024-05-24 - DoS Vulnerability via Non-String Input to bcrypt
**Vulnerability:** Unhandled promise rejections and Node.js server crashes caused by passing non-string values (like objects: `{"$ne": 1}`) to `bcrypt.hash()` and `bcrypt.compare()` via Express req.body.
**Learning:** `bcrypt` strictly expects strings for its `data` parameter. If given an object, it throws a synchronous error. Because these Express routes lacked a try/catch block and strict input type validation, this unhandled exception crashed the entire Node.js server, creating a DoS vector.
**Prevention:** Always explicitly validate the `typeof` user input for critical operations like hashing or comparing passwords (`typeof password === 'string'`) before passing them to external libraries, especially when using standard Express error handling.
