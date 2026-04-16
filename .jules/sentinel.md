## 2026-04-16 - Sensitive Data Exposure in Logs
**Vulnerability:** Raw JWT tokens and decoded user payloads were logged to the console via `console.log` in `middlewares/auth.js`.
**Learning:** Developers often leave debug logs in production, which can expose critical authentication tokens and PII to anyone with access to the server logs.
**Prevention:** Never log raw tokens or sensitive payload data in production middleware. Use explicit secure logging or sanitize data before output.
## 2026-04-16 - PII Exposure in Caching Logic
**Vulnerability:** User email was included in the cache key for news articles (`cacheKey = \`${user.email}|${category}|${language[0] || 'en'}\``), which was also logged to the console.
**Learning:** This exposed PII (emails) in server logs and unnecessarily duplicated cached data across different users requesting the same news categories, degrading cache performance.
**Prevention:** Always base cache keys only on the exact parameters needed to fetch the remote data (e.g., category and language), omitting user-specific identifiers unless the data is strictly user-private.
