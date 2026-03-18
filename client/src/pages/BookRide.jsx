import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function BookRide() {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [isBooking, setIsBooking] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleBook = async (e) => {
        e.preventDefault();
        setIsBooking(true);
        setError('');

        try {
            const response = await api.post('/rides/request', {
                pickup_location: pickup,
                drop_location: dropoff
            });
            
            const { ride } = response.data;
            // Navigate with the ride ID to the active ride page
            navigate('/active-ride', { state: { rideId: ride._id } });
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to request ride. Please try again.');
            setIsBooking(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div className="card" style={{ flex: '1 1 300px' }}>
                <h2>Book a Ride</h2>
                
                {error && (
                    <div style={{ backgroundColor: '#f8d7da', color: '#721c24', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleBook} style={{ marginTop: '1.5rem' }}>
                    <div className="form-group">
                        <label>Pickup Location</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter pickup address"
                            required
                            disabled={isBooking}
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Drop-off Location</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter drop-off address"
                            required
                            disabled={isBooking}
                            value={dropoff}
                            onChange={(e) => setDropoff(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isBooking}>
                        {isBooking ? 'Processing...' : 'Request Ride'}
                    </button>
                </form>
            </div>

            <div className="card" style={{ flex: '1 1 400px', minHeight: '300px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'var(--text-muted)' }}>📍 Dynamic Map View</p>
            </div>
        </div>
    );
}

export default BookRide;
