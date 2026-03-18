import { registerUser, loginUser, verifyJWT } from '../services/authService.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const register = asyncHandler(async (req, res) => {
    const correlationId = req.headers['x-correlation-id'];
    const result = await registerUser(req.body, correlationId);
    res.status(201).json(result);
});

export const login = asyncHandler(async (req, res) => {
    const result = await loginUser(req.body);
    res.status(200).json(result);
});

export const verify = (req, res) => {
    const token = req.body.token;
    const user = verifyJWT(token);
    res.status(200).json({ valid: true, user });
};
