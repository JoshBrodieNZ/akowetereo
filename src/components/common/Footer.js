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
          <a href="#" className="footer-link">Help</a>
          <Link to="/debug/vocabulary" className="footer-link">Debug</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;