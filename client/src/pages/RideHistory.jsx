import { useState, useEffect } from 'react';
import api from '../api';

function RideHistory() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            const response = await api.get('/rides/history');
            setHistory(response.data.rides);
        } catch (err) {
            console.error('Error fetching history', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    if (loading) return <div className="container">Loading history...</div>;

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <h2>Ride History</h2>
            <div style={{ marginTop: '2rem' }}>
                {history.length === 0 ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No rides found.</p>
                ) : (
                    history.map(ride => (
                        <div key={ride._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div>
                                <h4 style={{ margin: '0 0 0.25rem 0' }}>{ride.drop_location}</h4>
                                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    {new Date(ride.createdAt).toLocaleDateString()} at {new Date(ride.createdAt).toLocaleTimeString()}
                                </p>
                                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem' }}>From: {ride.pickup_location}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>${ride.fare}</p>
                                <span style={{
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '4px',
                                    fontSize: '0.75rem',
                                    backgroundColor: ride.status === 'COMPLETED' ? '#d4edda' : ride.status === 'CANCELLED' ? '#f8d7da' : '#fff3cd',
                                    color: ride.status === 'COMPLETED' ? '#155724' : ride.status === 'CANCELLED' ? '#721c24' : '#856404',
                                    fontWeight: 'bold'
                                }}>
                                    {ride.status}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default RideHistory;
