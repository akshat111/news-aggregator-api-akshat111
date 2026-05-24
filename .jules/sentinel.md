## 2024-05-24 - Hardcoded Secret in Authentication Logic
**Vulnerability:** The application was using a hardcoded secret key ('Akshat@123') as a fallback for JWT signing if `process.env.SECRET_KEY` was missing during user login.
**Learning:** Providing insecure defaults in authentication mechanisms bypasses the required configuration entirely, making it possible to deploy the application in an insecure state without any warnings. This allows attackers to forge valid authentication tokens trivially.
**Prevention:** Always fail securely by throwing an error or returning a 500 status when critical configuration elements like secrets are missing, rather than using fallback or default values.
