import { v4 as uuidv4 } from 'uuid';

export const logger = (service, message, data = {}) => {
    const timestamp = new Date().toISOString();
    console.log(JSON.stringify({
        timestamp,
        service,
        message,
        ...data
    }));
};

// Middleware to inject correlation ID and log requests
export const logMiddleware = (req, res, next) => {
    const correlationId = req.headers['x-correlation-id'] || uuidv4();
    req.correlationId = correlationId;
    res.setHeader('x-correlation-id', correlationId);

    logger('API_GATEWAY', `Incoming ${req.method} ${req.path}`, {
        ip: req.ip,
        userAgent: req.headers['user-agent'],
        correlationId
    });
    next();
};
