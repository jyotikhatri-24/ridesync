import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import RiderDashboard from './pages/RiderDashboard';
import DriverDashboard from './pages/DriverDashboard';
import BookRide from './pages/BookRide';
import ActiveRide from './pages/ActiveRide';
import RideHistory from './pages/RideHistory';
import PaymentPage from './pages/PaymentPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/rider" element={<RiderDashboard />} />
          <Route path="/driver" element={<DriverDashboard />} />
          <Route path="/book-ride" element={<BookRide />} />
          <Route path="/active-ride" element={<ActiveRide />} />
          <Route path="/history" element={<RideHistory />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
