import express from 'express';
import { initiatePayment, verifyPayment, getStatus } from '../controllers/paymentController.js';

const router = express.Router();

router.post('/initiate', initiatePayment);
router.get('/verify', verifyPayment);
router.get('/ride/:rideId', getStatus);

export default router;
