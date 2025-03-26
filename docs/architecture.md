# Application Architecture

## Overview

The Te Reo Māori Grammar Learning Application is built using a modular React architecture with a focus on component reusability, clear state management, and separation of concerns. This document outlines the overall architecture of the application.

## Component Hierarchy

The application follows a hierarchical component structure:

```
App
├── ProgressProvider (Context)
│   └── GlossaryProvider (Context)
│       └── AppContent
│           ├── Header
│           │   └── Navigation
│           ├── Main Content Area
│           │   ├── Dashboard
│           │   ├── LessonList
│           │   ├── LessonDetail
│           │   │   ├── SlideNavigation
│           │   │   ├── Slide Content
│           │   │   │   ├── MarkdownWithGlossary
│           │   │   │   └── Examples
│           │   │   │       └── SentenceHighlighter
│           │   │   └── ProgressControls
│           │   ├── ExerciseView
│           │   │   ├── MultipleChoiceExercise
│           │   │   └── MatchingExercise
│           │   ├── VocabularyDashboard
│           │   │   └── ListProgressCard
│           │   ├── VocabListDetail
│           │   │   └── WordList
│           │   ├── FlashcardSession
│           │   │   ├── Flashcard
│           │   │   └── SessionProgressBar
│           │   ├── GrammarReference
│           │   │   └── GrammarTermCard
│           │   └── Settings
│           ├── Footer
│           └── GlossarySidebar
│               ├── GlossaryTermDetail
│               ├── GlossarySearch
│               └── GlossaryBrowse
```

## State Management

The application uses React Context API for state management, with two primary contexts:

### ProgressContext

Responsible for:
- Tracking completed lessons and exercises
- Managing current lesson state
- Storing scores and achievements
- Tracking vocabulary learning progress
- Persisting data to localStorage
- Handling import/export functionality

### GlossaryContext

Responsible for:
- Managing the glossary sidebar state (open/closed, expanded/collapsed)
- Tracking the currently selected grammar term
- Providing search functionality for grammar terms
- Switching between different sidebar views

## Data Flow

Data flows through the application in a unidirectional pattern:

1. State is managed in Context Providers at the top level
2. State and functions are passed down to components via context hooks
3. Components dispatch actions by calling context functions
4. State updates trigger re-renders of affected components

Example flow for marking a lesson as complete:
```
LessonDetail
  → calls completeLesson() from ProgressContext
    → ProgressContext updates state
      → State changes persist to localStorage
        → UI components re-render to reflect completion
```

## Data Architecture

The application uses a modular data structure with separate files for different content types:

```
src/data/
├── lessons/
│   ├── index.js (exports combined lesson data)
│   └── modules/ (individual lesson files)
│       ├── lesson-1.js
│       ├── lesson-2.js
│       └── ...
├── exercises/
│   ├── index.js (exports combined exercise data)
│   └── modules/ (individual exercise files)
│       ├── exercise-1.js
│       ├── exercise-2.js
│       └── ...
├── glossary/
│   ├── index.js (exports combined glossary data)
│   └── terms/ (individual term files)
│       ├── term-1.js
│       ├── term-2.js
│       └── ...
└── vocabulary/
    ├── index.js (exports vocabulary lists)
    ├── lists.js (defines vocabulary lists)
    ├── words.js (defines vocabulary words)
    └── words/ (modular word files)
        ├── verbs.js
        ├── nouns.js
        └── ...
```

This modular approach allows for:
- Easier content management
- Content-specific code organization
- Scalability for adding new content
- Better git history for content changes

## Core Features

### 1. Interactive Sentence Analysis

The `SentenceHighlighter` component provides interactive sentence breakdown:
- Multiple grammatical levels (sentence, clause, phrase, word)
- Clickable elements with explanations
- Collapsible/expandable interface
- Phrase structure visualization

### 2. Markdown Content with Glossary Links

The `MarkdownWithGlossary` component:
- Renders Markdown content with ReactMarkdown
- Processes special link syntax for glossary terms and vocabulary lists
- Enables interactive references to grammar concepts
- Supports rich text formatting including tables and lists

### 3. Vocabulary Flashcards

The vocabulary system provides:
- Categorized vocabulary lists
- Spaced repetition learning
- Progress tracking
- Customizable practice sessions

### 4. Grammar Reference

The grammar reference system provides:
- Hierarchical organization of grammar concepts
- Detailed explanations with examples
- Interactive linking to related terms
- Searchable grammar database

## Technical Implementation

### Persistence

User progress is persisted using:
- Browser localStorage for data storage
- JSON serialization for data structure
- Base64 encoding for import/export functionality
- Debounced writes to prevent performance issues

### Routing

The application uses React Router v6 for navigation:
- Route definitions in App.js
- URL parameters for specific content (e.g., `/lessons/:lessonId`)
- Programmatic navigation with the `useNavigate` hook
- Route-based code organization

### Styling

The application uses:
- CSS Variables for theme consistency
- Component-specific CSS files
- Responsive design for mobile compatibility
- Utility classes for common patterns

## Debug Tools

The application includes debug tools for development:
- Vocabulary debug tool for content management
- Lesson debugging interface
- Grammar term editor
- Exercise inspector
- Conditional rendering based on environment variables

## Extension Points

The architecture supports extension in several ways:

1. **New Content Types**:
   - Create new data structures in the data directory
   - Add corresponding components and context providers

2. **Additional Exercise Types**:
   - Extend the ExerciseView component
   - Create new exercise type components
   - Update the exercise data structure

3. **Enhanced Analysis Tools**:
   - Extend the SentenceHighlighter component
   - Add new grammatical levels or visualizations

4. **New User Features**:
   - Add new routes in App.js
   - Create new components for the feature
   - Extend context providers as needed

## Performance Considerations

The application implements several performance optimizations:

1. **Data Loading**:
   - Modular data files that can be code-split
   - Lazy loading for infrequently accessed content
   - Memoization for expensive calculations

2. **Rendering**:
   - useCallback for event handlers to prevent unnecessary re-renders
   - useMemo for derived data
   - Conditional rendering to minimize DOM updates
   - Key-based optimization for lists

3. **Storage**:
   - Debounced localStorage writes
   - Selective updates to large data structures
   - Migration utilities for data format changes