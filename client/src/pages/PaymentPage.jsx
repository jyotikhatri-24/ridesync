import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api';

function PaymentPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { rideId, amount } = location.state || {};
    
    const [isProcessing, setIsProcessing] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handlePayment = async () => {
        if (!rideId) return;
        setIsProcessing(true);
        setError('');

        try {
            // 1. Initiate Payment in backend
            const initRes = await api.post('/payment/initiate', { ride_id: rideId, amount });
            const { payment } = initRes.data;

            // 2. Simulate external gateway delay (Stripe/Razorpay)
            setTimeout(async () => {
                try {
                    // 3. Verify Payment
                    await api.post('/payment/verify', { payment_id: payment._id, success: true });
                    setSuccess(true);
                    setIsProcessing(false);
                } catch (err) {
                    setError('Payment verification failed.');
                    setIsProcessing(false);
                }
            }, 2000);

        } catch (err) {
            setError('Failed to initiate payment.');
            setIsProcessing(false);
        }
    };

    if (!rideId) return <div className="container">Invalid payment session.</div>;

    return (
        <div className="container" style={{ maxWidth: '500px' }}>
            <div className="card" style={{ textAlign: 'center' }}>
                {!success ? (
                    <>
                        <h2>Payment Details</h2>
                        <div style={{ margin: '2rem 0', padding: '2rem', backgroundColor: 'var(--background)', borderRadius: '12px' }}>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Amount</p>
                            <h1 style={{ margin: 0, fontSize: '3rem' }}>${amount}</h1>
                        </div>
                        
                        <div style={{ textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                            <p><strong>Ride ID:</strong> {rideId}</p>
                            <p><strong>Method:</strong> Credit Card (Mock)</p>
                        </div>

                        {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}

                        <button 
                            className="success" 
                            style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                            onClick={handlePayment}
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing Transaction...' : 'Pay Now'}
                        </button>
                    </>
                ) : (
                    <div style={{ padding: '2rem 0' }}>
                        <div style={{ 
                            width: '80px', 
                            height: '80px', 
                            backgroundColor: '#28a745', 
                            color: 'white', 
                            borderRadius: '50%', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            fontSize: '2rem',
                            margin: '0 auto 1.5rem auto'
                        }}>✓</div>
                        <h2 style={{ color: '#28a745' }}>Payment Successful!</h2>
                        <p style={{ margin: '1rem 0 2rem 0', color: 'var(--text-muted)' }}>Thank you for riding with RideSync. Your receipt has been sent to your email.</p>
                        <button className="primary" style={{ width: '100%' }} onClick={() => navigate('/rider')}>
                            Back to Dashboard
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PaymentPage;
