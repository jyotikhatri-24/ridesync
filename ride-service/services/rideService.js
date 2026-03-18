import Ride from '../models/Ride.js';
import axios from 'axios';
import { config } from '../config/config.js';

const VALID_TRANSITIONS = {
    'REQUESTED': ['MATCHED', 'CANCELLED'],
    'MATCHED': ['ACCEPTED', 'CANCELLED'],
    'ACCEPTED': ['STARTED', 'CANCELLED'],
    'STARTED': ['COMPLETED'],
    'COMPLETED': [],
    'CANCELLED': []
};

const triggerNotification = async (userId, type, message, correlationId) => {
    try {
        await axios.post(`${config.API_GATEWAY_URL}/api/notifications/trigger`, {
            user_id: userId,
            type,
            message
        }, {
            headers: { 'x-correlation-id': correlationId }
        });
    } catch (err) {
        console.error(`[RideService] Failed to trigger notification for ${type}:`, err.message);
    }
};

export const createRide = async (riderId, rideData) => {
    const { pickup_location, drop_location } = rideData;
    
    const ride = new Ride({
        rider_id: riderId,
        pickup_location,
        drop_location,
        fare: Math.floor(Math.random() * (50 - 10 + 1)) + 10 // Mock fare logic
    });

    await ride.save();
    return ride;
};

export const matchDriver = async (rideId, correlationId) => {
    const ride = await Ride.findById(rideId);
    if (!ride) throw { status: 404, message: 'Ride not found' };
    if (ride.status !== 'REQUESTED') throw { status: 400, message: 'Ride is already processed' };

    try {
        const matchResponse = await axios.post(`${config.API_GATEWAY_URL}/api/drivers/match`, { 
            ride_id: rideId 
        }, {
            headers: { 'x-correlation-id': correlationId }
        });
        
        const { driver } = matchResponse.data;
        
        ride.driver_id = driver.user_id;
        ride.status = 'MATCHED';
        ride.timestamps.matched_at = new Date();
        await ride.save();
        
        // Notify Rider
        triggerNotification(ride.rider_id, 'RIDE_MATCHED', `A driver has been matched for your ride to ${ride.drop_location}`, correlationId);
        // Notify Driver
        triggerNotification(driver.user_id, 'NEW_ASSIGNMENT', `You have a new ride request to ${ride.drop_location}`, correlationId);

        return ride;
    } catch (err) {
        console.error('[RideService] Matching failed:', err.response?.data?.error || err.message);
        throw { status: 500, message: 'No drivers available at the moment' };
    }
};

export const updateRideStatus = async (rideId, newStatus, userId, correlationId) => {
    const ride = await Ride.findById(rideId);
    if (!ride) throw { status: 404, message: 'Ride not found' };

    const currentStatus = ride.status;

    if (!VALID_TRANSITIONS[currentStatus]) {
        throw { status: 500, message: `System error: State ${currentStatus} invalid` };
    }

    if (!VALID_TRANSITIONS[currentStatus].includes(newStatus)) {
        throw { status: 400, message: `Invalid transition from ${currentStatus} to ${newStatus}` };
    }

    // Role-based validation
    if (newStatus === 'ACCEPTED' && ride.driver_id !== userId) {
        throw { status: 403, message: 'Only the assigned driver can accept this ride' };
    }

    ride.status = newStatus;
    
    if (newStatus === 'ACCEPTED') {
        ride.timestamps.accepted_at = new Date();
        triggerNotification(ride.rider_id, 'DRIVER_ACCEPTED', 'Your driver has accepted the ride and is on the way!', correlationId);
    }
    if (newStatus === 'STARTED') {
        ride.timestamps.started_at = new Date();
        triggerNotification(ride.rider_id, 'RIDE_STARTED', 'Your ride has started. Have a safe trip!', correlationId);
    }
    if (newStatus === 'COMPLETED') {
        ride.timestamps.completed_at = new Date();
        triggerNotification(ride.rider_id, 'RIDE_COMPLETED', `Ride completed. Total fare: $${ride.fare}. Please proceed to payment.`, correlationId);
    }

    await ride.save();
    return ride;
};

export const getRideHistory = async (userId) => {
    return await Ride.find({
        $or: [{ rider_id: userId }, { driver_id: userId }]
    }).sort({ createdAt: -1 });
};

export const getActiveRide = async (userId) => {
    return await Ride.findOne({
        $or: [{ rider_id: userId }, { driver_id: userId }],
        status: { $in: ['REQUESTED', 'MATCHED', 'ACCEPTED', 'STARTED'] }
    });
};
