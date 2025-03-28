# Te Reo Māori Learning App Architecture

This document provides an overview of the application architecture and key components.

## Core Components

### Lesson System

The application uses a stream-based lesson organization:

- **StreamLessonList**: The main entry point for lessons, displaying lessons organized into streams (levels)
- **LessonDetail**: Displays individual lesson content with interactive features
- **StreamWrapUp**: Provides a summary and review at the end of each stream

The earlier `LessonList` component has been deprecated and replaced by `StreamLessonList` for a better hierarchical organization of content.

### Grammar Reference

The grammar reference provides a taxonomy of grammatical concepts:

- **GrammarReference**: Displays all grammar terms in a hierarchical structure
- **GlossarySidebar**: Provides quick reference for grammar terms while studying

### Vocabulary

- **VocabularyDashboard**: Entry point for vocabulary practice
- **VocabListDetail**: Shows detailed word lists
- **FlashcardSession**: Interactive practice for vocabulary

## State Management

The application uses React Context for state management:

- **ProgressContext**: Tracks user progress across lessons and streams
- **GlossaryContext**: Manages grammar reference state
- **SettingsContext**: Handles user preferences and application settings

## Data Organization

- Lessons are grouped into streams for progressive learning
- Grammar terms follow a hierarchical structure defined in `src/data/glossary/index.js`
- Vocabulary is organized into thematic lists

## UI Components

The application uses a consistent set of UI components for a unified experience:

- Cards, buttons, and interactive elements follow a common design system
- Responsive design adapts to different screen sizes
- Interactive elements have clear hover and active states

## Navigation

- HashRouter handles client-side routing
- Header provides quick access to main application sections
- Breadcrumbs and related content suggestions support exploration