import dotenv from 'dotenv';
dotenv.config();

export const config = {
    PORT: process.env.PORT || 5006,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/ridesync_payment',
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || 'sk_test_mock_123456789',
    API_GATEWAY_URL: process.env.API_GATEWAY || 'http://localhost:5000',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
