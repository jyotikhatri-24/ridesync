import mongoose from 'mongoose';
import { createClient } from 'redis';
import { config } from './config.js';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config.MONGO_URI);
        console.log(`[driver-service] MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[driver-service] DB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

export const redisClient = createClient({
    url: config.REDIS_URL,
    socket: {
        reconnectStrategy: (retries) => {
            if (retries > 3) {
                console.warn('[driver-service] Redis reconnection failed after maximum attempts. Caching disabled.');
                return new Error('Max retries reached');
            }
            return Math.min(retries * 100, 3000); // Backoff strategy
        }
    }
});

redisClient.on('error', (err) => console.log('[driver-service] Redis Error', err));
redisClient.on('connect', () => console.log('[driver-service] Connected to Redis'));

// Initialize Redis connection
(async () => {
    try {
        await redisClient.connect();
    } catch (err) {
        console.warn('[driver-service] Failed to connect to Redis. Continuing without cache.');
    }
})();
