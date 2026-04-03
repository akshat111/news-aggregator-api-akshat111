const jwt = require('jsonwebtoken');

function authenticationToken(req, res, next) {
    if (!process.env.SECRET_KEY) {
        return res.status(500).json({ error: 'Internal server error: Authentication misconfigured' });
    }

    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: 'Token missing' });

    const token = authHeader.split(' ')[1];
    if(!token) return res.status(401).json({ error: 'Token missing'});

    jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token'})
        };
        req.user = user;
        next();
    });
}

module.exports = authenticationToken;