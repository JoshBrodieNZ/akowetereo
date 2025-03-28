# Settings State Management

## Overview

The application implements a robust state management system for user settings using React's Context API and reducer pattern. This document outlines the implementation details and usage guidelines.

## Key Components

### 1. SettingsContext

The `SettingsContext` provides a centralized store for all application settings, including:

- **UI settings**: Theme, font size, high contrast mode
- **Content settings**: Display preferences for glossary links, sidebar behavior
- **Learning preferences**: Vocabulary practice settings, lesson view preferences
- **System settings**: Logging levels, analytics preferences

### 2. Settings Reducer

The settings reducer handles different actions:

- `UPDATE_SETTING`: Updates a top-level setting
- `RESET_SETTINGS`: Restores all settings to their default values
- `IMPORT_SETTINGS`: Imports settings from an external source

The reducer also supports updating nested settings through a path-based approach:

```javascript
// Example: Update a nested setting
updateNestedSetting('vocabListDefault.flashcardCount', 15);
```

### 3. LocalStorage Persistence

Settings are automatically persisted to localStorage and restored when the application loads. This ensures user preferences persist across sessions.

## Usage

### 1. Accessing Settings

Components can access settings using the `useSettings` hook:

```javascript
import { useSettings } from '../contexts/settings/SettingsContext';

const MyComponent = () => {
  const { settings, updateSetting } = useSettings();
  
  return (
    <div className={settings.theme === 'dark' ? 'dark-mode' : 'light-mode'}>
      {/* Component content */}
    </div>
  );
};
```

### 2. Updating Settings

The hook provides methods for updating settings:

```javascript
// Update a top-level setting
updateSetting('theme', 'dark');

// Update a nested setting
updateNestedSetting('vocabListDefault.flashcardCount', 20);

// Reset all settings to defaults
resetSettings();
```

### 3. Responding to Setting Changes

Components can react to setting changes by including settings in their dependency arrays:

```javascript
useEffect(() => {
  // Apply theme to document body
  document.body.className = settings.theme;
}, [settings.theme]);
```

## Integration with Logger

The settings system integrates with the application logger, allowing dynamic configuration of log levels:

```javascript
// Configure logger based on settings
useEffect(() => {
  logger.configureLogger({
    minLevel: settings.logLevel
  });
}, [settings.logLevel]);
```

## Settings UI

The Settings component provides a user interface for managing all application settings, organized into tabs:

1. **General**: Basic application settings
2. **Appearance**: Theme, font size, and visual preferences
3. **Learning**: Options for customizing the learning experience
4. **System**: Technical settings like logging levels
5. **Progress**: Tools for managing learning progress

## Best Practices

1. **Default Values**: Always provide sensible defaults for all settings
2. **Environment Awareness**: Adjust defaults based on the environment (development vs. production)
3. **Progressive Enhancement**: Make the application work without settings, enhanced by them
4. **Error Handling**: Handle localStorage access errors gracefully
5. **Validation**: Validate setting values before applying them