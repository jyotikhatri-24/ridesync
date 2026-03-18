import express from 'express';
import { getProfile, updateProfile } from '../controllers/userController.js';

const router = express.Router();

router.get('/profile', getProfile);
router.get('/profile/:id', getProfile);
router.post('/profile', updateProfile);

export default router;
