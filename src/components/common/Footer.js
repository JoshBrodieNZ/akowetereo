import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="copyright">
          © {new Date().getFullYear()} Ako Wetereo
        </p>
        <div className="footer-links">
          <a href="#" className="footer-link">Terms</a>
          <a href="#" className="footer-link">Privacy</a>
          <Link to="/policies/ai" className="footer-link">AI Policy</Link>
          <a href="#" className="footer-link">Help</a>
          {process.env.REACT_APP_DEBUG_MODE === 'true' && <Link to="/debug" className="footer-link">Debug</Link>}
        </div>
      </div>
    </footer>
  );
};

export default Footer;