## 2024-05-31 - Overly Verbose Debugging Logs Exposing Sensitive Information and PII Leakage
**Vulnerability:** Found `console.log` statements outputting raw JWT authentication tokens and fully decoded user objects in `middlewares/auth.js`. In addition, user emails (PII) were embedded into caching keys (`cacheKey`) in `routes/news.js`, which were also explicitly logged to the console, leading to PII exposure.
**Learning:** This occurred because debugging statements used during development to verify authentication and caching were not removed before moving the code towards production. Including user emails in caching keys not only caused PII leaks but also incorrectly isolated caches that should have been shared across all users querying identical news categories and languages.
**Prevention:**
1. Never log raw tokens, secrets, or decoded user PII in application logs.
2. Regularly audit logging behavior and use a logging framework that supports log levels (e.g., debug vs. info) which can be turned off in production.
3. When designing cache keys, avoid embedding PII unless the cached data is strictly personalized and sensitive; for global/shared data (like external news), group by shared parameters (e.g., category/language).
