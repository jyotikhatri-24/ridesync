import mongoose from 'mongoose';

const PaymentSchema = new mongoose.Schema({
    ride_id: { type: String, required: true },
    user_id: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'usd' },
    status: { 
        type: String, 
        enum: ['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'], 
        default: 'PENDING' 
    },
    stripe_session_id: { type: String },
    payment_method: { type: String },
    transaction_id: { type: String }
}, {
    timestamps: true
});

const Payment = mongoose.model('Payment', PaymentSchema);
export default Payment;
