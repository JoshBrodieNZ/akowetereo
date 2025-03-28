# Application Logging System

## Overview

The application implements a centralized logging system that provides consistent logging behavior throughout the codebase. The system supports different log levels, environment-specific behavior, and integration with the application settings.

## Key Features

### 1. Log Levels

The logger supports four log levels:

- **DEBUG**: Detailed information for debugging purposes
- **INFO**: General information about application operation
- **WARN**: Warnings that don't prevent the application from working
- **ERROR**: Serious issues that may impact functionality
- **NONE**: Completely disable logging (for testing or specific environments)

### 2. Environment-Based Configuration

Log levels are automatically adjusted based on the environment:

- **Development**: Shows all logs (DEBUG and above)
- **Production**: Shows only warnings and errors (WARN and above)

### 3. Formatting

Logs are formatted consistently with optional timestamps and level indicators:

```
[2023-07-01T12:34:56.789Z] [INFO] User settings updated
```

### 4. Special Log Types

The system includes specialized logging functions for common scenarios:

- `referenceWarning`: For missing or invalid references (glossary terms, vocabulary items)

## Usage

### 1. Basic Logging

```javascript
import logger from '../../utils/logging/logger';

// Basic logging at different levels
logger.debug('Detailed debugging information');
logger.info('General information message');
logger.warn('Warning about potential issues');
logger.error('Error that occurred', new Error('Details about the error'));

// Logging with additional data
logger.info('User updated profile', { userId: 123, fields: ['name', 'email'] });
```

### 2. Reference Warnings

```javascript
// Log a warning about a missing reference
logger.referenceWarning('glossary term', 'non-existent-term-id');
```

### 3. Configuration

```javascript
import { configureLogger, LOG_LEVELS } from '../../utils/logging/logger';

// Configure the logger
configureLogger({
  minLevel: LOG_LEVELS.INFO,
  includeTimestamps: true,
  collapseObjects: false
});
```

## Integration with Settings

The logging system integrates with the application settings to allow users to control the verbosity of logs:

```javascript
// In SettingsProvider
useEffect(() => {
  logger.configureLogger({
    minLevel: settings.logLevel
  });
}, [settings.logLevel]);
```

## Best Practices

1. **Appropriate Level**: Use the appropriate log level for each message
   - DEBUG: Detailed information only needed during development
   - INFO: General operational information
   - WARN: Potential issues that don't break functionality
   - ERROR: Serious issues that impact functionality

2. **Concise Messages**: Keep log messages concise but informative

3. **Structured Data**: Use the second parameter to pass structured data instead of concatenating strings

4. **Error Objects**: Pass full Error objects to `logger.error()` rather than just error messages

5. **Performance Considerations**: Avoid expensive operations in log messages that might be filtered

6. **Sensitive Information**: Never log sensitive user information or credentials

## Implementation Details

The logger uses conditional logic to avoid executing logging code when it would be filtered out based on the current log level. This optimizes performance in production where lower-level logs are disabled.