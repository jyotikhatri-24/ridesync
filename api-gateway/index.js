import express from 'express';
import cors from 'cors';
import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';
import { config } from './config/config.js';
import { logMiddleware } from './middleware/logger.js';
import { verifyToken } from './middleware/authMiddleware.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

/**
 * Standard Middleware
 */
app.use(cors());
app.use(express.json());
app.use(logMiddleware);

/**
 * Health Checks
 */
app.get('/health', (req, res) => res.json({ status: 'OK', service: 'api-gateway' }));

/**
 * Auth Middleware
 */
app.use(verifyToken);

/**
 * Microservice Routing (Proxy)
 */
const services = {
    '/api/auth': config.services.auth,
    '/api/users': config.services.users,
    '/api/drivers': config.services.drivers,
    '/api/rides': config.services.rides,
    '/api/location': config.services.location,
    '/api/payment': config.services.payment,
    '/api/notifications': config.services.notifications
};

for (const [route, target] of Object.entries(services)) {
    app.use(route, createProxyMiddleware({
        target,
        changeOrigin: true,
        pathRewrite: {
            [`^${route}`]: '', 
        },
        on: {
            proxyReq: (proxyReq, req, res) => {
                // Forward Identity and Trace Headers
                if (req.correlationId) proxyReq.setHeader('x-correlation-id', req.correlationId);
                if (req.user) {
                    proxyReq.setHeader('x-user-id', req.user.id);
                    proxyReq.setHeader('x-user-role', req.user.role);
                }
                fixRequestBody(proxyReq, req);
            }
        }
    }));
}

/**
 * Global Error Handler
 */
app.use(errorHandler);

app.listen(config.PORT, () => {
    console.log(`api-gateway running on port ${config.PORT}`);
});
