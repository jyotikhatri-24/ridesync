import Notification from '../models/Notification.js';

export const createNotification = async (data) => {
    const { user_id, type, message } = data;

    const notification = new Notification({
        user_id,
        type,
        message,
        status: 'PENDING'
    });

    await notification.save();

    // Mock sending logic (e.g. Email / Push)
    console.log(`[ALERT] Sending to User <${user_id}>: [${type}] ${message}`);

    // Update status to SENT
    notification.status = 'SENT';
    await notification.save();

    return notification;
};

export const getUserNotifications = async (userId) => {
    return await Notification.find({ user_id: userId }).sort({ createdAt: -1 });
};
