import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import components
import StudentLogin from './components/StudentLogin';
import WardenLogin from './components/WardenLogin';
import StudentDashboard from './components/StudentDashboard';
import WardenDashboard from './components/WardenDashboard';
import LeaveForm from './components/LeaveForm';

// Import logo
import logo from './assets/logo.jpg'; // place your image inside src/assets/logo.jpg

function Layout({ children }) {
  const location = useLocation();

  // Show header only on home page "/"
  const showHeader = location.pathname === "/";

  return (
    <>
      {showHeader && (
        <header className="header d-flex justify-content-center align-items-center p-3 shadow-sm bg-white">
          <img src={logo} alt="Institute Logo" className="header-logo" />
        </header>
      )}
      {children}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <div className="container home-layout">
                {/* Left side - Gate Image */}
                <div className="home-image">
                  <img src="/src/assets/gate.jpg" alt="Gate" />
                </div>

                {/* Right side - Login box */}
                <div className="login-container">
                  <h2 className="text-center mb-4">Hostel Leave Management System</h2>
                  <div className="text-center mb-4">
                    <p className="lead">Please select your user type</p>
                  </div>
                  <div className="d-grid gap-3">
                    <Link to="/student-login" className="btn btn-primary btn-lg btn-user-type">
                      Student Login
                    </Link>
                    <Link to="/warden-login" className="btn btn-secondary btn-lg btn-user-type">
                      Warden Login
                    </Link>
                  </div>
                </div>
              </div>
            }
          />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/warden-login" element={<WardenLogin />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/warden-dashboard" element={<WardenDashboard />} />
          <Route path="/leave-form" element={<LeaveForm />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
