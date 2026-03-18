import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import { config } from './config/config.js';
import { errorHandler } from './middleware/errorHandler.js';
import { initSocket } from './services/socketService.js';
import locationRoutes from './routes/locationRoutes.js';

const app = express();
const server = http.createServer(app);

/**
 * Standard Middleware
 */
app.use(cors());
app.use(express.json());

/**
 * Socket.io Initialization
 */
const io = new Server(server, {
    cors: {
        origin: '*', // Restrict to frontend URL in production
        methods: ['GET', 'POST']
    }
});

// Pass io into the dedicated service for handling
initSocket(io);

/**
 * Request logging middleware (Correlation ID tracking)
 */
app.use((req, res, next) => {
    console.log(`[location-service] ${req.method} ${req.path} | TraceID: ${req.headers['x-correlation-id'] || 'none'}`);
    next();
});

/**
 * Route Mounting
 */
app.use('/', locationRoutes);

/**
 * Global Error Handler
 */
app.use(errorHandler);

server.listen(config.PORT, () => {
    console.log(`location-service running on port ${config.PORT}`);
});
