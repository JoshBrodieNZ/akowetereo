import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  
  // Check if we're in debug mode - used to prevent highlighting nav items in debug mode
  const isDebugMode = location.pathname.includes('/debug');
  
  // Helper function to determine if a nav link should be active
  const isNavActive = (path) => {
    if (isDebugMode) return false; // Never highlight nav items in debug mode
    
    // Standard path checking logic
    if (path === '/') return location.pathname === '/';
    return location.pathname.includes(path);
  };
  
  return (
    <header className={`header ${isDebugMode ? 'debug-mode' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="logo">
          <h1>Ako Wetereo</h1>
        </Link>
        <nav className="nav">
          <ul className="nav-list">
            <li className="nav-item">
              <Link 
                to="/" 
                className={`nav-link ${isNavActive('/') ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/lessons" 
                className={`nav-link ${isNavActive('/lessons') ? 'active' : ''}`}
              >
                Lessons <span className="nav-badge">WIP</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/vocabulary" 
                className={`nav-link ${isNavActive('/vocabulary') ? 'active' : ''}`}
              >
                Vocabulary
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/grammar" 
                className={`nav-link ${isNavActive('/grammar') ? 'active' : ''}`}
              >
                Grammar Reference <span className="nav-badge">WIP</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/resources" 
                className={`nav-link ${isNavActive('/resources') ? 'active' : ''}`}
              >
                Further Study
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/settings" 
                className={`nav-link ${isNavActive('/settings') ? 'active' : ''}`}
              >
                Settings
              </Link>
            </li>
            {process.env.REACT_APP_DEBUG_MODE === 'true' && (
              <li className="nav-item debug-nav">
                <Link 
                  to="/debug" 
                  className={`debug-link ${location.pathname.includes('/debug') ? 'active' : ''}`}
                >
                  <span role="img" aria-label="Tools">🛠️</span> Debug
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;