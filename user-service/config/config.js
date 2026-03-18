import dotenv from 'dotenv';
dotenv.config();

export const config = {
    PORT: process.env.PORT || 5002,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/ridesync_user',
    API_GATEWAY_URL: process.env.API_GATEWAY || 'http://localhost:5000',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
