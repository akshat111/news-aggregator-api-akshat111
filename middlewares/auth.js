const jwt = require('jsonwebtoken');
//const SECRET_KEY = 'Akshat@123';

function authenticationToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: 'Token missing' });

    const token = authHeader.split(' ')[1];
    // 🛡️ SECURITY: Removed token console.log to prevent sensitive data exposure in logs
    if(!token) return res.status(401).json({ error: 'Token missing'}); //again check if token is present

    // 🛡️ SECURITY: Fail securely if SECRET_KEY is missing
    if (!process.env.SECRET_KEY) {
        console.error('CRITICAL: SECRET_KEY is not defined in environment variables.');
        return res.status(500).json({ error: 'Internal server error' });
    }

    jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
        if (err) {
            console.error("JWT verification failed:", err.message);
            return res.status(403).json({ error: 'Invalid token'})
        };
        // 🛡️ SECURITY: Removed user console.log to prevent PII exposure in logs
        req.user = user;
        next();
    });
}

module.exports = authenticationToken;