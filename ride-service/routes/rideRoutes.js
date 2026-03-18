import express from 'express';
import { requestRide, updateStatus, getHistory, getCurrentRide } from '../controllers/rideController.js';

const router = express.Router();

router.post('/request', requestRide);
router.post('/update-status/:id', updateStatus);
router.get('/history', getHistory);
router.get('/current', getCurrentRide);

export default router;
