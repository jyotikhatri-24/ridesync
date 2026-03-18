import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';

export const verifyToken = (req, res, next) => {
    // 1. Allow Auth/Health routes to pass
    if (req.path.startsWith('/api/auth') || req.path === '/health') {
        return next();
    }

    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(403).json({ error: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        
        // 2. Attach user info to request object
        req.user = decoded;

        // 3. Inject identity into headers for downstream services
        req.headers['x-user-id'] = decoded.id;
        req.headers['x-user-role'] = decoded.role;

        next();
    } catch (err) {
        console.error('[Gateway] Token verification failed:', err.message);
        return res.status(401).json({ error: 'Unauthorized! Invalid or expired token.' });
    }
};
