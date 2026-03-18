import { getUserProfile, upsertUserProfile } from '../services/userService.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getProfile = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'] || req.params.id;
    const profile = await getUserProfile(userId);
    res.status(200).json(profile);
});

export const updateProfile = asyncHandler(async (req, res) => {
    const userId = req.headers['x-user-id'] || req.body.userId;
    const profile = await upsertUserProfile(userId, req.body);
    res.status(200).json(profile);
});
