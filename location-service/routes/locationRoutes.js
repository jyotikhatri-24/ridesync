import express from 'express';
import { getOnlineDrivers, getHealth } from '../controllers/locationController.js';

const router = express.Router();

router.get('/health', getHealth);
router.get('/online-drivers', getOnlineDrivers);

export default router;
