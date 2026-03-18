import Payment from '../models/Payment.js';
import Stripe from 'stripe';
import { config } from '../config/config.js';

const stripe = new Stripe(config.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (paymentData) => {
    const { ride_id, user_id, amount, success_url, cancel_url } = paymentData;

    // 1. Create Checkout Session on Stripe
    const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
            price_data: {
                currency: 'usd',
                product_data: {
                    name: `RideSync Payment | Ride: ${ride_id}`,
                },
                unit_amount: Math.round(amount * 100), // convert to cents
            },
            quantity: 1,
        }],
        mode: 'payment',
        success_url,
        cancel_url,
        client_reference_id: ride_id,
        metadata: {
            user_id,
            ride_id
        }
    });

    // 2. Log Pending Payment in DB
    const payment = new Payment({
        ride_id,
        user_id,
        amount,
        stripe_session_id: session.id,
        status: 'PENDING'
    });
    
    await payment.save();

    return { 
        sessionId: session.id, 
        checkoutUrl: session.url 
    };
};

export const verifyPayment = async (sessionId) => {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    
    if (!session) throw { status: 404, message: 'Session not found' };

    const status = session.payment_status === 'paid' ? 'COMPLETED' : 'FAILED';
    const transactionId = session.payment_intent;

    return await Payment.findOneAndUpdate(
        { stripe_session_id: sessionId },
        { status, transaction_id: transactionId },
        { new: true }
    );
};

export const getPaymentDetails = async (rideId) => {
    return await Payment.findOne({ ride_id: rideId });
};
