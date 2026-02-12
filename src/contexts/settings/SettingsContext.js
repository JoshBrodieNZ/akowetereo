import React, { createContext, useContext, useReducer, useEffect } from 'react';
import logger, { LOG_LEVELS } from '../../utils/logging/logger';

// Define initial settings state
const initialSettings = {
  // UI settings
  theme: 'light',
  fontSize: 'medium',
  highContrast: false,
  
  // Content settings
  showGlossaryLinks: true, // Always enabled, no toggle in UI
  autoExpandSidebar: false,
  defaultLessonView: 'default',
  
  // User preferences
  vocabListDefault: {
    flashcardCount: 10,
    includeKnownWords: false,
    shuffleWords: true,
    showTypeLabelOnUnrevealedCard: false
  },
  
  // System settings
  logLevel: process.env.NODE_ENV === 'production' ? LOG_LEVELS.WARN : LOG_LEVELS.DEBUG,
  analyticsEnabled: process.env.NODE_ENV === 'production'
};

// Create the settings context
const SettingsContext = createContext();

// Define action types
const ActionTypes = {
  UPDATE_SETTING: 'UPDATE_SETTING',
  RESET_SETTINGS: 'RESET_SETTINGS',
  IMPORT_SETTINGS: 'IMPORT_SETTINGS'
};

// Settings reducer
const settingsReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.UPDATE_SETTING:
      // Handle nested settings with path notation
      if (action.path) {
        const path = action.path.split('.');
        const newState = { ...state };
        let current = newState;
        
        // Traverse the path until the second-to-last element
        for (let i = 0; i < path.length - 1; i++) {
          current[path[i]] = { ...current[path[i]] };
          current = current[path[i]];
        }
        
        // Set the value at the final path element
        current[path[path.length - 1]] = action.value;
        return newState;
      }
      
      // Simple top-level setting
      return {
        ...state,
        [action.setting]: action.value
      };
      
    case ActionTypes.RESET_SETTINGS:
      return { ...initialSettings };
      
    case ActionTypes.IMPORT_SETTINGS:
      return {
        ...state,
        ...action.settings
      };
      
    default:
      return state;
  }
};

// Settings provider component
export const SettingsProvider = ({ children }) => {
  const [settings, dispatch] = useReducer(settingsReducer, initialSettings, () => {
    // Initialize settings from localStorage if available
    try {
      const storedSettings = localStorage.getItem('appSettings');
      return storedSettings ? { ...initialSettings, ...JSON.parse(storedSettings) } : initialSettings;
    } catch (error) {
      logger.warn('Failed to load settings from localStorage', error);
      return initialSettings;
    }
  });
  
  // Save settings to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem('appSettings', JSON.stringify(settings));
    } catch (error) {
      logger.warn('Failed to save settings to localStorage', error);
    }
    
    // Configure logger based on settings
    logger.configureLogger({
      minLevel: settings.logLevel
    });
  }, [settings]);
  
  // Settings action creators
  const updateSetting = (setting, value) => {
    dispatch({
      type: ActionTypes.UPDATE_SETTING,
      setting,
      value
    });
    logger.debug(`Setting updated: ${setting}`, { [setting]: value });
  };
  
  const updateNestedSetting = (path, value) => {
    dispatch({
      type: ActionTypes.UPDATE_SETTING,
      path,
      value
    });
    logger.debug(`Setting updated: ${path}`, { path, value });
  };
  
  const resetSettings = () => {
    dispatch({ type: ActionTypes.RESET_SETTINGS });
    logger.info('Settings reset to defaults');
  };
  
  const importSettings = (settings) => {
    dispatch({
      type: ActionTypes.IMPORT_SETTINGS,
      settings
    });
    logger.info('Settings imported');
  };
  
  return (
    <SettingsContext.Provider value={{
      settings,
      updateSetting,
      updateNestedSetting,
      resetSettings,
      importSettings
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

// Custom hook for using settings
export const useSettings = () => {
  const context = useContext(SettingsContext);
  
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  
  return context;
};

export default SettingsContext;