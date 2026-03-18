import { onboardDriver, updateDriverStatus, findAndLockDriver, getAvailableDrivers } from '../services/driverService.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const onboard = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'] || req.body.userId;
    const driver = await onboardDriver(userId, req.body);
    res.status(201).json(driver);
});

export const updateStatus = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'] || req.body.userId;
    const { status } = req.body;
    const driver = await updateDriverStatus(userId, status);
    res.status(200).json(driver);
});

export const findAndLock = asyncHandler(async (req, res) => {
    const { ride_id } = req.body;
    if (!ride_id) throw { status: 400, message: 'ride_id is required' };

    const driver = await findAndLockDriver(ride_id);
    if (!driver) throw { status: 404, message: 'No available drivers found' };

    res.status(200).json({ driver });
});

export const listAvailable = asyncHandler(async (req, res) => {
    const drivers = await getAvailableDrivers();
    res.status(200).json(drivers);
});
