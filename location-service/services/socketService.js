import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';

const activeDrivers = new Map();

export const initSocket = (io) => {
    // Auth Middleware for Sockets
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) return next(new Error('Auth error: No token'));

        try {
            const decoded = jwt.verify(token, config.JWT_SECRET);
            socket.user = decoded;
            next();
        } catch (err) {
            next(new Error('Auth error: Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`[location-service] User ${socket.user.id} Connected | Socket: ${socket.id}`);

        // DRIVER EVENTS
        socket.on('driver_online', () => {
            activeDrivers.set(socket.user.id, { socketId: socket.id, location: null });
            console.log(`[location-service] Driver ${socket.user.id} is ONLINE`);
        });

        socket.on('driver_location_update', (data) => {
            const { ride_id, lat, lng } = data;
            activeDrivers.set(socket.user.id, { socketId: socket.id, location: { lat, lng } });

            if (ride_id) {
                io.to(`ride_${ride_id}`).emit('location_updated', { 
                    driver_id: socket.user.id, 
                    lat, 
                    lng 
                });
            }
        });

        socket.on('driver_offline', () => {
            activeDrivers.delete(socket.user.id);
            console.log(`[location-service] Driver ${socket.user.id} is OFFLINE`);
        });

        // RIDER EVENTS
        socket.on('join_ride_room', (ride_id) => {
            socket.join(`ride_${ride_id}`);
            console.log(`[location-service] User ${socket.user.id} joined room: ride_${ride_id}`);
        });

        // DISCONNECT
        socket.on('disconnect', () => {
            activeDrivers.delete(socket.user.id);
            console.log(`[location-service] Client Disconnected: ${socket.id}`);
        });
    });
};

export { activeDrivers };
