import { Link } from 'react-router-dom';

function RiderDashboard() {
    return (
        <div className="container">
            <h2>Welcome back, Rider!</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <h3>Need a ride?</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Book a ride and get moving in minutes.</p>
                    <Link to="/book-ride">
                        <button className="primary">Book a Ride</button>
                    </Link>
                </div>

                <div className="card" style={{ textAlign: 'center' }}>
                    <h3>Current Ride</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Check the status of your active ride.</p>
                    <Link to="/active-ride">
                        <button style={{ backgroundColor: 'var(--secondary)', color: 'white' }}>View Active Ride</button>
                    </Link>
                </div>

                <div className="card" style={{ textAlign: 'center' }}>
                    <h3>Past Rides</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>View your ride history and receipts.</p>
                    <Link to="/history">
                        <button style={{ backgroundColor: 'var(--secondary)', color: 'white' }}>Ride History</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default RiderDashboard;
