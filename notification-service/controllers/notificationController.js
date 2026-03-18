import * as notificationService from '../services/notificationService.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const triggerNotification = asyncHandler(async (req, res) => {
    const { user_id, type, message } = req.body;
    if (!user_id || !type || !message) throw { status: 400, message: 'Missing notification details' };

    const notification = await notificationService.createNotification(req.body);
    res.status(201).json({ message: 'Notification triggered', notification });
});

export const getHistory = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'] || req.params.id;
    if (!userId) throw { status: 401, message: 'User ID required' };

    const notifications = await notificationService.getUserNotifications(userId);
    res.status(200).json({ count: notifications.length, notifications });
});
