import express from 'express';
import { onboard, updateStatus, findAndLock, listAvailable } from '../controllers/driverController.js';

const router = express.Router();

router.post('/onboard', onboard);
router.post('/status', updateStatus);
router.post('/match', findAndLock);
router.get('/available', listAvailable);

export default router;
