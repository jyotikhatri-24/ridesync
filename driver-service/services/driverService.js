import Driver from '../models/Driver.js';
import { redisClient } from '../config/db.js';

export const clearDriverCache = async () => {
    if (redisClient.isReady) {
        await redisClient.del('available_drivers');
    }
};

export const onboardDriver = async (userId, data) => {
    let driver = await Driver.findOne({ user_id: userId });
    if (driver) throw { status: 400, message: 'Driver profile already exists' };

    driver = new Driver({ user_id: userId, ...data });
    await driver.save();
    return driver;
};

export const updateDriverStatus = async (userId, status) => {
    const driver = await Driver.findOneAndUpdate(
        { user_id: userId },
        { status, user_id: userId },
        { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    await clearDriverCache();
    return driver;
};

export const findAndLockDriver = async (rideId) => {
    // Atomic update to prevent race conditions
    const driver = await Driver.findOneAndUpdate(
        { status: 'AVAILABLE' },
        { status: 'ON_RIDE', current_ride_id: rideId },
        { new: true }
    );
    
    if (driver) {
        await clearDriverCache();
    }
    
    return driver;
};

export const getAvailableDrivers = async () => {
    if (redisClient.isReady) {
        try {
            const cached = await redisClient.get('available_drivers');
            if (cached) return { source: 'redis', ...JSON.parse(cached) };
        } catch (err) {
            console.error('[driver-service] Redis cache read error:', err.message);
        }
    }

    const drivers = await Driver.find({ status: 'AVAILABLE' });
    const payload = { count: drivers.length, drivers };

    if (redisClient.isReady) {
        try {
            await redisClient.setEx('available_drivers', 60, JSON.stringify(payload));
        } catch (err) {
            console.error('[driver-service] Redis cache write error:', err.message);
        }
    }

    return { source: 'mongodb', ...payload };
};
