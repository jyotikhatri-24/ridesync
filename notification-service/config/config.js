import dotenv from 'dotenv';
dotenv.config();

export const config = {
    PORT: process.env.PORT || 5007,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/ridesync_notification',
    SENDGRID_API_KEY: process.env.SENDGRID_API_KEY || 'SG.test.mock',
    API_GATEWAY_URL: process.env.API_GATEWAY || 'http://localhost:5000',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
