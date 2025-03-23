import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="copyright">
          © {new Date().getFullYear()} Te Reo Grammar Learning Application
        </p>
        <div className="footer-links">
          <a href="#" className="footer-link">Terms</a>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Help</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;