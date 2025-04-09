import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css';
import App from './App';

// Expose a debug mode enabler function to the window object
// This allows enabling debug mode from the Chrome Dev Tools console
window.enableDebugMode = () => {
  // Set the debug mode flag in localStorage
  localStorage.setItem('APP_DEBUG_MODE_ENABLED', 'true');
  
  // Give feedback in the console
  console.log('%c Debug Mode Enabled! ', 'background: #4CAF50; color: white; font-size: 14px; font-weight: bold; padding: 5px;');
  console.log('Refresh the page to access debug features.');
  console.log('To access the debug dashboard, navigate to /debug');
  console.log('To disable debug mode, run: window.disableDebugMode()');
  
  return 'Debug mode enabled. Please refresh the page for changes to take effect.';
};

// Also expose a function to disable debug mode
window.disableDebugMode = () => {
  // Remove the debug mode flag from localStorage
  localStorage.removeItem('APP_DEBUG_MODE_ENABLED');
  
  // Give feedback in the console
  console.log('%c Debug Mode Disabled ', 'background: #f44336; color: white; font-size: 14px; font-weight: bold; padding: 5px;');
  console.log('Refresh the page to apply changes.');
  
  return 'Debug mode disabled. Please refresh the page for changes to take effect.';
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);