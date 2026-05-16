## 2024-05-17 - Type Confusion DoS in Auth Routes
**Vulnerability:**
Unauthenticated type confusion DoS in `/signup` and `/login` where non-string inputs (like arrays) passed to `bcrypt` crash the Express server.
**Learning:**
`bcrypt` methods throw errors when given non-string types. Since Express 4 doesn't catch these in async handlers, the Node.js process crashes, leading to a trivial Denial of Service.
**Prevention:**
Ensure cryptographic functions strictly validate input types (`typeof === 'string'`) before processing.
