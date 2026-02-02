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
          <Link to="/policies/terms" className="footer-link">Terms</Link>
          <Link to="/policies/privacy" className="footer-link">Privacy</Link>
          <Link to="/policies/ai" className="footer-link">AI Policy</Link>
          <Link to="/help" className="footer-link">Help</Link>
          <a href="https://github.com/JoshBrodieNZ/akowetereo_data/issues" target="_blank" rel="noopener noreferrer" className="footer-link">Report an issue</a>
          {process.env.REACT_APP_DEBUG_MODE === 'true' && <Link to="/debug" className="footer-link">Debug</Link>}
        </div>
      </div>
    </footer>
  );
};

export default Footer;