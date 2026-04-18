const jwt = require('jsonwebtoken');
//const SECRET_KEY = 'Akshat@123';

function authenticationToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: 'Token missing' });

    const token = authHeader.split(' ')[1];
    if(!token) return res.status(401).json({ error: 'Token missing'}); //again check if token is present

    if (!process.env.SECRET_KEY) {
        console.error('CRITICAL: SECRET_KEY is not defined in environment variables.');
        return res.status(500).json({ error: 'Internal server error' });
    }

    jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
        if (err) {
            console.error("JWT verification failed"); // removed err.message to avoid information leak
            return res.status(403).json({ error: 'Invalid token'})
        };
        req.user = user;
        next();
    });
}

module.exports = authenticationToken;