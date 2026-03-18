import mongoose from 'mongoose';
import { config } from './config.js';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config.MONGO_URI);
        console.log(`[auth-service] MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[auth-service] DB Connection Error: ${error.message}`);
        process.exit(1);
    }
};
