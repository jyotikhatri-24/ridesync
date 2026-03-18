export const errorHandler = (err, req, res, next) => {
    console.error(`[payment-service] Error Trace:`, err);
    
    // Check for Stripe-specific errors
    if (err.type === 'StripeCardError') {
        return res.status(400).json({ error: err.message });
    }

    const statusCode = err.status || 500;
    res.status(statusCode).json({
        error: err.message || 'Internal Server Error',
        correlationId: req.headers['x-correlation-id'] || null
    });
};
