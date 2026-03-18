import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import { config } from './config/config.js';
import { errorHandler } from './middleware/errorHandler.js';
import notificationRoutes from './routes/notificationRoutes.js';

const app = express();

/**
 * Standard Middleware
 */
app.use(cors());
app.use(express.json());

/**
 * DB Connection
 */
connectDB();

/**
 * Request logging middleware (Correlation ID tracking)
 */
app.use((req, res, next) => {
    console.log(`[notification-service] ${req.method} ${req.path} | TraceID: ${req.headers['x-correlation-id'] || 'none'}`);
    next();
});

/**
 * Route Mounting
 */
app.get('/health', (req, res) => res.json({ status: 'OK', service: 'notification-service' }));
app.use('/', notificationRoutes);

/**
 * Global Error Handler
 */
app.use(errorHandler);

app.listen(config.PORT, () => {
    console.log(`notification-service running on port ${config.PORT}`);
});
