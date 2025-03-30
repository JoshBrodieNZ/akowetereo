# Te Reo Māori Learning App - Technical Architecture

This document provides a comprehensive overview of the application's architecture, implementation details, and technical design.

## Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **State Management**: React Context API
- **Styling**: CSS Modules with CSS Variables
- **Storage**: Browser LocalStorage API
- **Build Tool**: Create React App
- **Markdown Support**: React Markdown with remark-gfm

## Core Architecture

### Application Structure

```
/repos/app_test/
├── public/                    # Static assets
├── src/
│   ├── components/
│   │   ├── common/            # Shared components (Header, Footer, etc.)
│   │   ├── exercises/         # Exercise components
│   │   ├── glossary/          # Grammar reference components
│   │   ├── lessons/           # Lesson components
│   │   └── vocabulary/        # Vocabulary and flashcard components
│   ├── contexts/              # React Context API providers
│   ├── data/
│   │   ├── exercises/         # Exercise content data
│   │   ├── glossary/          # Grammar reference data
│   │   ├── lessons/           # Lesson content data
│   │   └── vocabulary/        # Vocabulary data
│   ├── hooks/                 # Custom React hooks
│   ├── styles/                # Global CSS
│   ├── utils/                 # Utility functions
│   ├── App.js                 # Main application component
│   └── index.js               # Entry point
```

### Core Components

#### Lesson System

The application uses a stream-based lesson organization:

- **StreamLessonList**: The main entry point for lessons, displaying lessons organized into streams (levels)
- **LessonDetail**: Displays individual lesson content with interactive features
  - Renders modular lesson content with a slide-based approach
  - Processes special syntax for glossary and vocabulary links
  - Integrates the sentence highlighter for grammar examples
- **StreamWrapUp**: Provides a summary and review at the end of each stream

The earlier `LessonList` component has been deprecated and replaced by `StreamLessonList` for a better hierarchical organization of content.

#### Sentence Highlighter

The core interactive feature of the application:
- Enables interactive breakdown of example sentences
- Provides multiple levels of analysis (sentence, clause, phrase, word)
- Uses a collapsible interface that expands when the user wants to analyze a sentence
- Supports custom highlighting of grammatical components

```jsx
// SentenceHighlighter.js - Core interaction
const [selectedLevel, setSelectedLevel] = useState(null);
const [selectedElement, setSelectedElement] = useState(null);
const [showBreakdown, setShowBreakdown] = useState(false);
const [isExpanded, setIsExpanded] = useState(false); 

// Only show levels that have data in the breakdown
const availableLevels = allLevels.filter(level => 
  breakdown && breakdown[level.id] && breakdown[level.id].length > 0
);

// In collapsed state, just render the analyze button
if (!isExpanded) {
  return (
    <div className="sentence-highlighter collapsed">
      <button 
        className="expand-btn" 
        onClick={() => setIsExpanded(true)}
      >
        Analyse this sentence
      </button>
    </div>
  );
}
```

#### Grammar Reference

The grammar reference provides a taxonomy of grammatical concepts:

- **GrammarReference**: Displays all grammar terms in a hierarchical structure
- **GlossarySidebar**: Provides quick reference for grammar terms while studying
  - Slide-in panel that displays term details
  - Supports search functionality
  - Can be toggled between collapsed and expanded states

#### Vocabulary System

- **VocabularyDashboard**: Entry point for vocabulary practice
- **VocabListDetail**: Shows detailed word lists
- **FlashcardSession**: Interactive practice for vocabulary with spaced repetition concepts

### State Management

The application uses React Context for state management:

#### ProgressContext

Manages and persists user progress:

```jsx
// Key methods
const completeLesson = (lessonId) => { /* ... */ };
const completeExercise = (exerciseId, score) => { /* ... */ };
const setCurrentLesson = (lessonId) => { /* ... */ };
const resetProgress = () => { /* ... */ };
const exportProgress = () => { /* Base64 encoding */ };
const importProgress = (base64String) => { /* Base64 decoding */ };
```

#### GlossaryContext

Manages the grammar reference functionality:

```jsx
// Key methods
const openGlossary = (termId) => { /* ... */ };
const closeGlossary = () => { /* ... */ };
const searchTerms = (query) => { /* ... */ };
const expandSidebar = () => { /* ... */ }; // Toggle between narrow and expanded view
```

#### SettingsContext

Handles user preferences and application settings.

## Data Models

### Lesson Data Structure

Lessons use a flexible, modular format:

```javascript
// src/data/lessons/modules/lesson-id.js
export default {
  id: 'lesson-id',
  title: 'Lesson Title',
  description: 'Brief description',
  exercise: 'related-exercise-id',
  tags: ['tag1', 'tag2'],
  level: 1,
  content: [
    {
      title: 'Slide Title',
      elements: [
        {
          type: 'text',
          content: `## Markdown content with [[ref|glossary links|term-id]]`
        },
        {
          type: 'explanation',
          content: 'Explanation content with *markdown* support'
        },
        {
          type: 'example',
          sentence: 'Te reo Māori example sentence',
          translation: 'English translation',
          breakdown: { /* breakdown object */ },
          note: 'Optional note about this example'
        }
        // More elements...
      ]
    }
    // More slides...
  ]
}
```

The application also supports a legacy lesson format for backward compatibility.

### Exercise Data Structure

```javascript
// src/data/exercises/modules/exercise-id.js
export default {
  id: 'exercise-id',
  title: 'Exercise Title',
  questions: [
    {
      type: 'multiple-choice',
      questionText: 'Question text',
      options: [ /* ... */ ],
      correctAnswer: 'Correct option',
      correctFeedback: 'Feedback for correct answer',
      incorrectFeedback: 'Feedback for incorrect answer'
    },
    {
      type: 'matching',
      questionText: 'Match items',
      pairs: [
        { left: 'Left item', right: 'Right item' }
      ]
    }
  ]
}
```

### Glossary Data Structure

```javascript
// src/data/glossary/terms/term-id.js
export default {
  id: 'term-id',
  term: 'Grammar Term',
  maoriTerm: 'Te Reo Māori equivalent',
  shortDefinition: 'Brief definition',
  parentTerm: 'parent-term-id',        // Hierarchical relationship
  hierarchyLevel: 2,                   // Level in the hierarchy
  breadcrumbPath: ['parent-term-id'],  // Path in hierarchy
  isParent: true,                      // Has child terms
  childTerms: ['child-term-id'],       // Child term IDs
  longDefinition: `Detailed explanation with **Markdown** support`,
  examples: [
    {
      maori: 'Example in te reo Māori',
      english: 'English translation',
      explanation: 'Explanation of this example'
    }
  ],
  relatedTerms: ['related-term-id1', 'related-term-id2']
}
```

### Vocabulary Data Structure

```javascript
// Vocabulary list definition
{
  id: 'list-id',
  title: 'List Title',
  description: 'List description',
  wordIds: ['word-id-1', 'word-id-2', 'word-id-3']
}

// Word definition
{
  id: 'word-id',
  maori: 'Māori word',
  english: 'English translation',
  example: 'Example sentence',
  exampleTranslation: 'Example translation'
}
```

## UI Implementation

### CSS Architecture

The application uses a combination of:

1. **Global CSS Variables** (in `index.css`):
   ```css
   :root {
     --primary-color: #4CAF50;
     --secondary-color: #2196F3;
     --accent-color: #FFC107;
     /* ... */
   }
   ```

2. **Component-specific CSS files** that import and use these variables

3. **Utility classes** for common styling patterns:
   ```css
   .flex { display: flex; }
   .flex-col { flex-direction: column; }
   .items-center { align-items: center; }
   .justify-center { justify-content: center; }
   /* ... */
   ```

### Responsive Design

The application implements responsive design through:
- Flexible layouts using CSS Grid and Flexbox
- Media queries for different viewport sizes
- Relative units (rem, %, vh/vw) instead of fixed pixels
- Mobile-first approach with progressive enhancement

### Accessibility Features

- Semantic HTML structure
- ARIA attributes for interactive components
- Keyboard navigation support
- Focus management for modals and dialogs
- Color contrast compliance

## Storage Implementation

### User Progress

Progress data is persisted using localStorage:

```javascript
// Save progress
localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));

// Load progress
const savedProgress = localStorage.getItem(STORAGE_KEY);
if (savedProgress) {
  setProgress(JSON.parse(savedProgress));
}
```

### Import/Export Functionality

Data can be exported and imported for backup or transfer:

```javascript
// Export
const progressString = JSON.stringify(progress);
return btoa(progressString);

// Import
const progressString = atob(base64String);
const importedProgress = JSON.parse(progressString);
```

## Extension Points

The application is designed to be extended in these ways:

1. **New Exercise Types**:
   - Create a new exercise component
   - Add handling in ExerciseView.js
   - Create new exercise modules in the data structure

2. **Enhanced Sentence Highlighting**:
   - Extend SentenceHighlighter.js with new visualization modes
   - Add new breakdown levels beyond sentence/clause/phrase/word

3. **Additional Progress Metrics**:
   - Extend ProgressContext.js with new tracking methods
   - Update Dashboard.js to display new metrics

4. **User Customization**:
   - Add theme/appearance options in Settings.js
   - Implement difficulty levels

## Common Implementation Tasks

### Adding a New Route

1. Import the component in App.js
2. Add a new Route element in the Routes component
3. Update Header.js to include a navigation link

### Creating a New Component

1. Create a new JS file in the appropriate directory
2. Create a corresponding CSS file
3. Use React hooks for state and side effects
4. Export the component and import where needed

## Repository Specifics

### Local-only Repository

This is a fully local repository without an upstream remote configured:
- All development happens locally
- There is no remote repository to push changes to 
- Branch merging must be done manually by the user

### AI Agent Tool Limitations

- **No Git Merge Tool**: The AI agent environment does not have access to a `git merge` tool
- **Remote Code Execution**: The `execute_code_via_gemini` function runs code in a remote environment, not locally

## Performance Considerations

- **Lazy Loading**: Components and data are loaded only when needed
- **Memoization**: React.memo and useMemo for expensive computations
- **Code Splitting**: Break the bundle into smaller chunks
- **Debouncing**: For search and other frequently triggered actions
- **Virtualization**: For long lists to minimize DOM elements

## Testing Strategy

The application can be tested through:
- Unit tests for utility functions
- Component tests for UI elements
- Integration tests for user flows
- End-to-end tests for critical paths

## Deployment Considerations

The application is designed as a static site that can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static file server

No server-side components are required for core functionality.