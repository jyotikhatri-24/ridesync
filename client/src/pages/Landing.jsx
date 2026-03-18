import { Link } from 'react-router-dom';

function Landing() {
    return (
        <div className="container" style={{ textAlign: 'center', marginTop: '10vh' }}>
            <h1 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>Welcome to RideSyn</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                The seamless real-time ride-sharing platform.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <Link to="/register">
                    <button className="primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}>
                        Get Started
                    </button>
                </Link>
                <Link to="/login">
                    <button style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem', backgroundColor: 'var(--secondary)', color: 'white' }}>
                        Login
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default Landing;
