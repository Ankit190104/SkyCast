import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-card mt-5" style={{ 
      borderRadius: '24px 24px 0 0', 
      padding: '2rem 1rem 1.5rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div className="row g-4">
          {/* Brand & Description */}
          <div className="col-md-4">
            <h5 className="text-white mb-3">🌤️ SkyCast</h5>
            <p className="text-white-50 small">
              Your SkyCast companion – accurate forecasts, beautiful design, and real-time data.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="text-white mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white-50 text-decoration-none small">Home</Link></li>
              <li className="mt-2"><Link to="/details" className="text-white-50 text-decoration-none small">Weather Details</Link></li>
              <li className="mt-2"><Link to="/favorites" className="text-white-50 text-decoration-none small">Favorites</Link></li>
              <li className="mt-2"><Link to="/settings" className="text-white-50 text-decoration-none small">Settings</Link></li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="col-md-4">
            <h5 className="text-white mb-3">Connect</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-white-50 text-decoration-none">📧 Email</a>
              <a href="#" className="text-white-50 text-decoration-none">🐦 Twitter</a>
              <a href="#" className="text-white-50 text-decoration-none">💬 GitHub</a>
            </div>
            <p className="text-white-50 small mt-3">
              Data provided by OpenWeatherMap
            </p>
          </div>
        </div>

        <hr className="my-3" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        <div className="text-center">
          <p className="text-white-50 small mb-0">
            © {currentYear} SkyCast. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;