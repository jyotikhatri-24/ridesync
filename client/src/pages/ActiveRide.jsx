import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../api';

function ActiveRide() {
    const [ride, setRide] = useState(null);
    const [driverLocation, setDriverLocation] = useState({ lat: 40.7128, lng: -74.0060 });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const { rideId } = location.state || {};

    useEffect(() => {
        if (!rideId) {
            setLoading(false);
            return;
        }

        // 1. Fetch initial ride state
        const fetchRide = async () => {
            try {
                const response = await api.get(`/rides/${rideId}`);
                setRide(response.data);
            } catch (err) {
                console.error('Error fetching ride:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchRide();

        // Polling for status updates if not using WebSockets for state
        const interval = setInterval(fetchRide, 5000);

        // 2. Connect to real-time location service
        const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5005', {
            auth: { token: localStorage.getItem('token') }
        });

        socket.on('connect', () => {
            socket.emit('join_ride_room', rideId);
        });

        socket.on('location_updated', (data) => {
            setDriverLocation({ lat: data.lat, lng: data.lng });
        });

        return () => {
            clearInterval(interval);
            socket.disconnect();
        };
    }, [rideId, navigate]);

    if (loading) return <div className="container">Loading ride details...</div>;

    if (!rideId || !ride) return (
        <div className="container" style={{ maxWidth: '500px', marginTop: '10vh', textAlign: 'center' }}>
            <div className="card">
                <h2>No Active Ride</h2>
                <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>You don't have an active ride right now.</p>
                <button className="primary" onClick={() => navigate('/rider')}>Book a Ride</button>
            </div>
        </div>
    );

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <div className="card">
                <h2>Active Ride</h2>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap-reverse' }}>
                    <div style={{ flex: '1 1 300px' }}>
                        <div style={{ padding: '1rem', backgroundColor: 'var(--background)', borderRadius: '8px', marginBottom: '1rem' }}>
                            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>Ride Status</h3>
                            <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{ride.status}</p>
                            <small>ID: {rideId}</small>
                        </div>

                        <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                            <h4>Ride Info</h4>
                            <p><strong>From:</strong> {ride.pickup_location}</p>
                            <p><strong>To:</strong> {ride.drop_location}</p>
                            <p><strong>Fare:</strong> ${ride.fare}</p>
                        </div>

                        {ride.status === 'COMPLETED' && (
                            <button
                                className="success"
                                style={{ width: '100%', marginTop: '1.5rem' }}
                                onClick={() => navigate('/payment', { state: { rideId: ride._id, amount: ride.fare } })}
                            >
                                Proceed to Payment
                            </button>
                        )}
                    </div>

                    <div style={{ flex: '1 1 350px', minHeight: '300px', backgroundColor: '#e9ecef', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', overflow: 'hidden' }}>
                        <div style={{ textAlign: 'center', padding: '1rem' }}>
                            <h4 style={{ margin: 0, color: 'var(--text-muted)' }}>📍 Live Driver Tracking</h4>
                            <p style={{ fontFamily: 'monospace', fontSize: '1.1rem', marginTop: '1rem' }}>
                                Lat: {driverLocation.lat.toFixed(4)}<br />
                                Lng: {driverLocation.lng.toFixed(4)}
                            </p>
                            <div style={{
                                marginTop: '2rem',
                                width: '20px',
                                height: '20px',
                                backgroundColor: 'var(--primary)',
                                borderRadius: '50%',
                                boxShadow: '0 0 10px var(--primary)',
                                animation: 'pulse 1.5s infinite'
                            }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ActiveRide;
