/* eslint-disable import/no-anonymous-default-export */
/**
 * Application logging utility
 * 
 * This module provides structured logging with different levels and
 * the ability to disable logs in production environments.
 */

// Log levels with numeric values for comparison
export const LOG_LEVELS = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
  NONE: 4  // For completely disabling logs
};

/**
 * Default configuration for the logger
 * In production: Only show warnings and errors
 * In development: Show all logs
 */
const defaultConfig = {
  // Default minimum level is based on the environment
  minLevel: process.env.NODE_ENV === 'production' 
    ? LOG_LEVELS.WARN 
    : LOG_LEVELS.DEBUG,
  
  // Whether to include timestamps in logs
  includeTimestamps: true,
  
  // Whether to collapse objects in console 
  collapseObjects: process.env.NODE_ENV === 'production',
  
  // Enable special warning for missing references
  enableReferenceWarnings: true
};

// Current logger configuration (merged with defaults)
let config = { ...defaultConfig };

/**
 * Configure the logger settings
 * @param {Object} newConfig - Configuration options
 */
export const configureLogger = (newConfig = {}) => {
  config = { ...defaultConfig, ...newConfig };
};

/**
 * Format a log message with optional timestamp
 * @param {string} level - The log level
 * @param {string} message - The message to log
 * @returns {string} - Formatted message
 */
const formatMessage = (level, message) => {
  const timestamp = config.includeTimestamps ? `[${new Date().toISOString()}] ` : '';
  return `${timestamp}[${level}] ${message}`;
};

/**
 * Check if a log level should be displayed
 * @param {number} level - The numeric log level
 * @returns {boolean} - Whether the log should be displayed
 */
const shouldLog = (level) => {
  return level >= config.minLevel;
};

/**
 * Log a debug message
 * @param {string} message - The message to log
 * @param {any} data - Optional data to log
 */
export const debug = (message, data) => {
  if (!shouldLog(LOG_LEVELS.DEBUG)) return;
  
  if (data) {
    console.debug(formatMessage('DEBUG', message), config.collapseObjects ? data : '', data);
  } else {
    console.debug(formatMessage('DEBUG', message));
  }
};

/**
 * Log an info message
 * @param {string} message - The message to log
 * @param {any} data - Optional data to log
 */
export const info = (message, data) => {
  if (!shouldLog(LOG_LEVELS.INFO)) return;
  
  if (data) {
    console.info(formatMessage('INFO', message), config.collapseObjects ? data : '', data);
  } else {
    console.info(formatMessage('INFO', message));
  }
};

/**
 * Log a warning message
 * @param {string} message - The message to log
 * @param {any} data - Optional data to log
 */
export const warn = (message, data) => {
  if (!shouldLog(LOG_LEVELS.WARN)) return;
  
  if (data) {
    console.warn(formatMessage('WARN', message), config.collapseObjects ? data : '', data);
  } else {
    console.warn(formatMessage('WARN', message));
  }
};

/**
 * Log an error message
 * @param {string} message - The message to log
 * @param {Error|any} error - The error or data to log
 */
export const error = (message, error) => {
  if (!shouldLog(LOG_LEVELS.ERROR)) return;
  
  if (error) {
    console.error(formatMessage('ERROR', message), error);
  } else {
    console.error(formatMessage('ERROR', message));
  }
};

/**
 * Special function for logging reference warnings (missing IDs, etc.)
 * @param {string} type - The type of reference ('glossary', 'vocabulary', etc.)
 * @param {string} id - The ID that was not found
 */
export const referenceWarning = (type, id) => {
  if (!config.enableReferenceWarnings) return;
  
  warn(`Reference not found: ${type} '${id}'`);
};

// Export a default object with all methods
export default {
  debug,
  info,
  warn,
  error,
  referenceWarning,
  configureLogger,
  LOG_LEVELS
};