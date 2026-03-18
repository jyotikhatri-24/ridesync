import { useState, useEffect } from 'react';
import api from '../api';

function DriverDashboard() {
    const [status, setStatus] = useState('OFFLINE');
    const [activeRide, setActiveRide] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDriverData = async () => {
        try {
            // In a real app, we might have a specific /driver/me endpoint
            // For now, we use current-ride to see if any ride is assigned
            const rideRes = await api.get('/rides/current');
            setActiveRide(rideRes.data);
            
            // Check status via driver service (using mock/proxy)
            // Ideally auth includes this or we have a profile fetch
        } catch (err) {
            console.error('Error fetching driver data', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDriverData();
        const interval = setInterval(fetchDriverData, 5000);
        return () => clearInterval(interval);
    }, []);

    const toggleStatus = async (newStatus) => {
        try {
            await api.post('/drivers/status', { status: newStatus });
            setStatus(newStatus);
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleRideAction = async (rideId, nextStatus) => {
        try {
            await api.post(`/rides/update-status/${rideId}`, { status: nextStatus });
            fetchDriverData();
        } catch (err) {
            alert(err.response?.data?.error || 'Action failed');
        }
    };

    if (loading) return <div className="container">Loading Dashboard...</div>;

    return (
        <div className="container" style={{ maxWidth: '900px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Driver Console</h2>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ 
                        width: '12px', 
                        height: '12px', 
                        borderRadius: '50%', 
                        backgroundColor: status === 'AVAILABLE' ? '#28a745' : '#dc3545' 
                    }}></span>
                    <strong>{status}</strong>
                    <button 
                        onClick={() => toggleStatus(status === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE')}
                        className={status === 'AVAILABLE' ? 'secondary' : 'primary'}
                    >
                        Go {status === 'AVAILABLE' ? 'Offline' : 'Online'}
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {/* Active Ride Card */}
                <div className="card">
                    <h3>Current Assignment</h3>
                    {activeRide ? (
                        <div style={{ marginTop: '1rem' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'var(--background)', borderRadius: '8px', marginBottom: '1rem' }}>
                                <p><strong>Status:</strong> {activeRide.status}</p>
                                <p><strong>From:</strong> {activeRide.pickup_location}</p>
                                <p><strong>To:</strong> {activeRide.drop_location}</p>
                                <p><strong>Fare:</strong> ${activeRide.fare}</p>
                            </div>

                            {activeRide.status === 'MATCHED' && (
                                <button className="primary" style={{ width: '100%' }} onClick={() => handleRideAction(activeRide._id, 'ACCEPTED')}>
                                    Accept Ride
                                </button>
                            )}

                            {activeRide.status === 'ACCEPTED' && (
                                <button className="success" style={{ width: '100%' }} onClick={() => handleRideAction(activeRide._id, 'STARTED')}>
                                    Start Trip
                                </button>
                            )}

                            {activeRide.status === 'STARTED' && (
                                <button className="success" style={{ width: '100%' }} onClick={() => handleRideAction(activeRide._id, 'COMPLETED')}>
                                    Complete Trip
                                </button>
                            )}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>No active rides. Go online to receive requests.</p>
                    )}
                </div>

                {/* Earnings/Stats Card */}
                <div className="card">
                    <h3>Today's Stats</h3>
                    <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                            <h4 style={{ margin: 0 }}>Rides</h4>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0.5rem 0' }}>0</p>
                        </div>
                        <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                            <h4 style={{ margin: 0 }}>Earnings</h4>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0.5rem 0', color: '#28a745' }}>$0.00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DriverDashboard;
