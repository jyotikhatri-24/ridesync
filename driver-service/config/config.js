import dotenv from 'dotenv';
dotenv.config();

export const config = {
    PORT: process.env.PORT || 5003,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/ridesync_driver',
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
    API_GATEWAY_URL: process.env.API_GATEWAY || 'http://localhost:5000',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
