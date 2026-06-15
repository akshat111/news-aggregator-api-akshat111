## 2025-02-19 - Type Confusion DoS and Hardcoded Secret Vulnerabilities

**Vulnerability:** The application was vulnerable to Type Confusion Denial of Service (DoS) because it passed unsanitized user inputs (`password` string) to `bcrypt.hash` and `bcrypt.compare`, and there were no length checks on these inputs. In addition, the application fell back to a hardcoded string `Akshat@123` for JWT signing (`process.env.SECRET_KEY || 'Akshat@123'`) and `console.log`ged sensitive PII (tokens and decoded user data).

**Learning:** Missing explicit type validation for user inputs sent to native libraries (like `bcrypt` requiring strings) allows unauthenticated attackers to cause an application crash (e.g. by passing an object) due to unhandled promise rejections or exceptions. Fallback hardcoded secrets are a critical security oversight in JWT generation. Exposing tokens to standard logs risks severe breaches when logs are aggregated.

**Prevention:** Always implement strict type validation (`typeof value === 'string'`) and reasonable length limits for all user-submitted fields before processing them. Eliminate hardcoded secrets by failing fast (e.g. returning a 500 error) if environment variables are missing. Scrub application logs of sensitive PII or authentication artifacts.
