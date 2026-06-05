
## 2024-05-24 - Unhandled Type Confusion DoS in bcrypt
**Vulnerability:** The application was vulnerable to a Denial of Service (DoS) attack due to type confusion in the `/users/signup` and `/users/login` routes. Passing an object to the `password` field (instead of a string) caused `bcrypt.hash` or `bcrypt.compare` to throw a synchronous error, crashing the unhandled Express route.
**Learning:** Express.js 4.x does not automatically catch and handle errors thrown in asynchronous route handlers. Methods from external libraries like `bcrypt` are strict about their input types and can throw unhandled errors if they receive unexpected data types, resulting in complete application crashes for all users.
**Prevention:** Always validate and strictly check the types (`typeof value === 'string'`) and lengths of all user inputs before passing them to sensitive functions like cryptographic libraries or database queries.
