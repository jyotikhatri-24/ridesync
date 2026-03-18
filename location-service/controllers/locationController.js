import { activeDrivers } from '../services/socketService.js';

export const getOnlineDrivers = (req, res) => {
    const drivers = Array.from(activeDrivers.entries()).map(([id, data]) => ({
        id,
        location: data.location
    }));
    res.status(200).json({ count: drivers.length, drivers });
};

export const getHealth = (req, res) => {
    res.json({ status: 'OK', service: 'location-service' });
};
