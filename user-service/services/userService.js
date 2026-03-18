import UserProfile from '../models/UserProfile.js';

export const getUserProfile = async (userId) => {
    const profile = await UserProfile.findOne({ userId });
    if (!profile) throw { status: 404, message: 'Profile not found' };
    return profile;
};

export const upsertUserProfile = async (userId, data) => {
    const { name, email, role, phoneNumber, profileImage } = data;
    
    return await UserProfile.findOneAndUpdate(
        { userId },
        { 
            userId, 
            name, 
            email, 
            role: role || 'RIDER', 
            phoneNumber, 
            profileImage 
        },
        { new: true, upsert: true }
    );
};
