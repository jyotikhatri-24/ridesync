import * as rideService from '../services/rideService.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const requestRide = asyncHandler(async (req, res) => {
    const riderId = req.headers['x-user-id'];
    const correlationId = req.headers['x-correlation-id'];
    if (!riderId) throw { status: 401, message: 'Rider identity required' };

    const ride = await rideService.createRide(riderId, req.body);
    
    try {
        const matchedRide = await rideService.matchDriver(ride._id, correlationId);
        res.status(201).json({ message: 'Driver matched', ride: matchedRide });
    } catch (matchErr) {
        res.status(201).json({ message: 'Ride requested, searching for driver...', ride });
    }
});

export const updateStatus = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'];
    const correlationId = req.headers['x-correlation-id'];
    const { status } = req.body;
    const { id } = req.params;

    const ride = await rideService.updateRideStatus(id, status, userId, correlationId);
    res.status(200).json({ message: `Ride updated to ${status}`, ride });
});

export const getHistory = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'];
    if (!userId) throw { status: 401, message: 'Identity required' };

    const rides = await rideService.getRideHistory(userId);
    res.status(200).json({ count: rides.length, rides });
});

export const getCurrentRide = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'];
    if (!userId) throw { status: 401, message: 'Identity required' };

    const ride = await rideService.getActiveRide(userId);
    if (!ride) return res.status(200).json({ ride: null });
    res.status(200).json({ ride });
});
