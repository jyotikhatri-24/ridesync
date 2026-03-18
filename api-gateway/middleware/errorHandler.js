export const errorHandler = (err, req, res, next) => {
    console.error(`[API_GATEWAY] Global Error:`, err);
    
    const statusCode = err.status || 500;
    res.status(statusCode).json({
        error: err.message || 'Internal Server Error',
        correlationId: req.correlationId || null
    });
};
