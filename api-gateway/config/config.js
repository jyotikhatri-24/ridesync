import dotenv from 'dotenv';
dotenv.config();

export const config = {
    PORT: process.env.PORT || 5010,
    JWT_SECRET: process.env.JWT_SECRET || 'supersecretjwtkey_ridesync_prod_2026',
    NODE_ENV: process.env.NODE_ENV || 'development',
    services: {
        auth: process.env.AUTH_SERVICE_URL || 'http://localhost:5001',
        users: process.env.USER_SERVICE_URL || 'http://localhost:5002',
        drivers: process.env.DRIVER_SERVICE_URL || 'http://localhost:5003',
        rides: process.env.RIDE_SERVICE_URL || 'http://localhost:5004',
        location: process.env.LOCATION_SERVICE_URL || 'http://localhost:5005',
        payment: process.env.PAYMENT_SERVICE_URL || 'http://localhost:5006',
        notifications: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5007'
    }
};
