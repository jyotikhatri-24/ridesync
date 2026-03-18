export const errorHandler = (err, req, res, next) => {
    console.error(`[driver-service] Error Trace:`, err);
    console.error(`[driver-service] TraceID:`, req.headers['x-correlation-id'] || 'none');

    const statusCode = err.status || 500;
    res.status(statusCode).json({
        error: err.message || 'Internal Server Error',
        correlationId: req.headers['x-correlation-id'] || null
    });
};
