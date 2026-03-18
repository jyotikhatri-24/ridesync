import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import axios from 'axios';
import { config } from '../config/config.js';

export const registerUser = async (userData, correlationId) => {
    const { name, email, password, role } = userData;

    let user = await User.findOne({ email });
    if (user) throw { status: 400, message: 'User already exists' };

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
        name,
        email,
        password: hashedPassword,
        role: role || 'RIDER'
    });

    await user.save();

    const payload = { id: user._id, role: user.role };
    const token = jwt.sign(payload, config.JWT_SECRET, { expiresIn: '7d' });

    // Trigger Welcome Notification (Asynchronous)
    axios.post(`${config.API_GATEWAY_URL}/api/notifications/trigger`, {
        user_id: user._id,
        type: 'WELCOME',
        message: `Welcome to RideSync, ${name}! We're glad to have you as a ${role.toLowerCase()}.`
    }, {
        headers: { 'x-correlation-id': correlationId }
    }).catch(err => console.error('[AuthService] Welcome notification failed:', err.message));

    return { 
        token, 
        user: { id: user._id, name, email, role: user.role } 
    };
};

export const loginUser = async (credentials) => {
    const { email, password } = credentials;

    const user = await User.findOne({ email });
    if (!user) throw { status: 400, message: 'Invalid credentials' };

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw { status: 400, message: 'Invalid credentials' };

    const payload = { id: user._id, role: user.role };
    const token = jwt.sign(payload, config.JWT_SECRET, { expiresIn: '7d' });

    return { 
        token, 
        user: { id: user._id, name: user.name, email: user.email, role: user.role } 
    };
};

export const verifyJWT = (token) => {
    if (!token) throw { status: 401, message: 'No token' };

    try {
        return jwt.verify(token, config.JWT_SECRET);
    } catch (error) {
        throw { status: 401, message: 'Token invalid' };
    }
};
