import mongoose from 'mongoose';
import { config } from './config.js';

export const connectDB = async () => {
    try {
        console.log("Connected DB:", process.env.MONGO_URI);
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[payment-service] MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[payment-service] DB Connection Error: ${error.message}`);
        process.exit(1);
    }
};
