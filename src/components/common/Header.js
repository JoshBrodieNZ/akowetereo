import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <h1>Ako Wetereo</h1>
        </Link>
        <nav className="nav">
          <ul className="nav-list">
            <li className="nav-item">
              <Link 
                to="/" 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/lessons" 
                className={`nav-link ${location.pathname.includes('/lessons') ? 'active' : ''}`}
              >
                Lessons
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/vocabulary" 
                className={`nav-link ${location.pathname.includes('/vocabulary') ? 'active' : ''}`}
              >
                Vocabulary
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/grammar" 
                className={`nav-link ${location.pathname === '/grammar' ? 'active' : ''}`}
              >
                Grammar Reference
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/settings" 
                className={`nav-link ${location.pathname === '/settings' ? 'active' : ''}`}
              >
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;