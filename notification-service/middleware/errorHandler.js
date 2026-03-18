export const errorHandler = (err, req, res, next) => {
    console.error(`[notification-service] Error Trace:`, err);
    
    const statusCode = err.status || 500;
    res.status(statusCode).json({
        error: err.message || 'Internal Server Error',
        correlationId: req.headers['x-correlation-id'] || null
    });
};
