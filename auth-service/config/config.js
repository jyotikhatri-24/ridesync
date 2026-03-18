import dotenv from 'dotenv';
dotenv.config();

export const config = {
    PORT: process.env.PORT || 5001,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/ridesync_auth',
    JWT_SECRET: process.env.JWT_SECRET || 'supersecretjwtkey_ridesync_prod_2026',
    API_GATEWAY_URL: process.env.API_GATEWAY || 'http://localhost:5000',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
