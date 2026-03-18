import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">RideSyn</Link>
            </div>
            <div className="navbar-menu">
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="nav-btn primary">Register</Link>
            </div>
        </nav>
    );
}

export default Navbar;
