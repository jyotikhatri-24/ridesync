import * as paymentService from '../services/paymentService.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const initiatePayment = asyncHandler(async (req, res) => {
    const { ride_id, amount, success_url, cancel_url } = req.body;
    const user_id = req.headers['x-user-id'];

    if (!ride_id || !amount) throw { status: 400, message: 'Missing payment details' };

    const result = await paymentService.createCheckoutSession({
        ride_id,
        user_id,
        amount,
        success_url,
        cancel_url
    });

    res.status(200).json(result);
});

export const verifyPayment = asyncHandler(async (req, res) => {
    const { sessionId } = req.query;
    if (!sessionId) throw { status: 400, message: 'sessionId is required' };

    const payment = await paymentService.verifyPayment(sessionId);
    res.status(200).json({ status: payment.status, payment });
});

export const getStatus = asyncHandler(async (req, res) => {
    const { rideId } = req.params;
    const payment = await paymentService.getPaymentDetails(rideId);
    if (!payment) throw { status: 404, message: 'Payment not found' };

    res.status(200).json(payment);
});
