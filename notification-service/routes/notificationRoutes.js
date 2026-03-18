import express from 'express';
import { triggerNotification, getHistory } from '../controllers/notificationController.js';

const router = express.Router();

router.post('/trigger', triggerNotification);
router.get('/user/:id', getHistory);

export default router;
