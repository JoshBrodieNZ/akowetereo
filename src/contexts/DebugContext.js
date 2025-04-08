import React, { createContext, useContext } from 'react';

// Create context with default value based on environment variable
const DebugContext = createContext(process.env.REACT_APP_DEBUG_MODE === 'true');

export const DebugProvider = ({ children }) => {
  // Debug mode is set based on the environment variable
  const isDebugMode = process.env.REACT_APP_DEBUG_MODE === 'true';
  
  // Log the debug mode value when the provider initializes
  console.log('Debug Mode Environment Variable:', process.env.REACT_APP_DEBUG_MODE);
  console.log('Is Debug Mode Enabled:', isDebugMode);
  
  return (
    <DebugContext.Provider value={isDebugMode}>
      {children}
    </DebugContext.Provider>
  );
};

// Custom hook to use the debug context
export const useDebug = () => useContext(DebugContext);