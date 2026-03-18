import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true }, // Links to Auth Service user ID
    name: { type: String, required: true },
    email: { type: String, required: true },
    role: { type: String, enum: ['RIDER', 'DRIVER'], default: 'RIDER' },
    phoneNumber: { type: String },
    profileImage: { type: String },
    rating: { type: Number, default: 5.0 }
}, {
    timestamps: true
});

const UserProfile = mongoose.model('UserProfile', UserSchema);
export default UserProfile;
