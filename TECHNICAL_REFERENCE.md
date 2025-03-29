# Te Reo Māori Grammar Learning Application - Technical Reference

This document provides detailed technical information about the application's implementation to help AI agents or developers understand and work with the codebase.

## Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **State Management**: React Context API
- **Styling**: CSS Modules with CSS Variables
- **Storage**: Browser LocalStorage API
- **Build Tool**: Create React App

## Core Components

### App.js

The main application component that:
- Sets up routing with React Router
- Provides context providers
- Renders the base layout (Header, content area, Footer, GlossarySidebar)

```jsx
// Basic structure - AppContent component with access to context hooks
const AppContent = () => {
  const { isOpen, isExpanded } = useGlossary();
  
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <main className={`main-content ${isOpen && isExpanded ? 'with-expanded-sidebar' : ''}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lessons" element={<LessonList />} />
            <Route path="/lessons/:lessonId" element={<LessonDetail />} />
            <Route path="/exercises/:exerciseId" element={<ExerciseView />} />
            <Route path="/vocabulary" element={<VocabularyDashboard />} />
            <Route path="/vocabulary/:listId" element={<VocabListDetail />} />
            <Route path="/vocabulary/:listId/practice" element={<FlashcardSession />} />
            <Route path="/grammar" element={<GrammarReference />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <Footer />
        <GlossarySidebar />
      </div>
    </Router>
  );
};

function App() {
  return (
    <ProgressProvider>
      <GlossaryProvider>
        <AppContent />
      </GlossaryProvider>
    </ProgressProvider>
  );
}
```

### Context Providers

#### ProgressContext.js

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

#### GlossaryContext.js

Manages the grammar reference functionality:

```jsx
// Key methods
const openGlossary = (termId) => { /* ... */ };
const closeGlossary = () => { /* ... */ };
const searchTerms = (query) => { /* ... */ };
const expandSidebar = () => { /* ... */ }; // Toggle between narrow and expanded view
```

### Lesson Components

#### LessonList.js

Displays all available lessons with their completion status and description.

### Vocabulary Components

#### VocabularyDashboard.js
Displays available vocabulary lists and learning progress.

#### VocabListDetail.js
Shows details of a specific vocabulary list with word counts and practice options.

#### FlashcardSession.js
Provides an interactive flashcard practice session for vocabulary learning.

#### Flashcard.js
Individual flashcard component with flip animation to show word translations.

#### LessonDetail.js

Renders individual lesson content with:
- Slide navigation
- Markdown rendering with glossary term and vocabulary list processing
- Example rendering
- Progress tracking

The component supports both legacy and flexible slide formats:

```jsx
// Rendering different slide formats
{currentContent.elements && currentContent.elements.length > 0 ? (
  // New flexible format with elements array
  <div className="slide-elements">
    {currentContent.elements.map((element, index) => (
      <SlideElement key={index} element={element} />
    ))}
  </div>
) : (
  // Legacy format with fixed properties
  <>
    {currentContent.text && (
      <div className="lesson-text">
        <MarkdownWithGlossary text={currentContent.text} />
      </div>
    )}
    {/* Other fixed elements... */}
  </>
)}
```

#### Element Components

The new flexible slide structure uses a set of specialized components:

- **SlideElement**: Router component that renders the appropriate element based on type
- **TextElement**: Renders markdown text with glossary support
- **ExplanationElement**: Renders explanation boxes with titles and content
- **ExampleElement**: Renders examples with the SentenceHighlighter
- **NoteElement**: Renders note content with special styling

```jsx
// SlideElement.js - Core component for rendering different element types
const SlideElement = ({ element }) => {
  if (!element || !element.type) return null;

  switch (element.type) {
    case 'text':
      return <TextElement content={element.content} />;
    case 'explanation':
      return <ExplanationElement content={element.content} />;
    case 'example':
      return <ExampleElement 
        sentence={element.sentence}
        translation={element.translation}
        breakdown={element.breakdown}
        note={element.note}
      />;
    case 'note':
      return <NoteElement content={element.content} />;
    default:
      console.warn(`Unknown element type: ${element.type}`);
      return null;
  }
};
```

#### SentenceHighlighter.js

Enables interactive breakdown of example sentences with a collapsible interface:

```jsx
// Key state
const [selectedLevel, setSelectedLevel] = useState(null);
const [selectedElement, setSelectedElement] = useState(null);
const [showBreakdown, setShowBreakdown] = useState(false);
const [isExpanded, setIsExpanded] = useState(false); // Controls collapsed/expanded state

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

### Exercise Components

#### ExerciseView.js

Container for exercises that:
- Loads exercise data
- Tracks scoring
- Provides feedback
- Records completion

#### MultipleChoiceExercise.js

Renders multiple-choice questions with:
- Option selection
- Answer submission
- Visual feedback

#### MatchingExercise.js

Implements matching exercises with:
- Shuffled items
- Visual match indicators
- Match/unmatch functionality

### Glossary Components

#### GlossarySidebar.js

Slide-in panel for displaying grammar references:
- Term details view with Markdown support
- Search functionality
- Browse all terms view
- Collapsible/expandable interface

#### GlossaryTermDetail.js

Displays detailed information about a grammar term with:
- Explanations
- Examples
- Related terms

#### MarkdownWithGlossary.js

New component that renders Markdown content and processes special link syntax:

```jsx
const MarkdownWithGlossary = ({ text }) => {
  // Get hooks for glossary and vocabulary
  const { openGlossary } = useGlossary();
  const { navigateToVocabList } = useVocabulary();
  
  // Reference to the content container
  const contentRef = useRef(null);
  
  // After rendering, process text nodes to find and convert reference links
  useEffect(() => {
    if (!contentRef.current) return;
    
    // Process text nodes to find [[ref|text|id]] or [[vocab|text|id]] patterns
    // Convert these to interactive buttons that open glossary terms or vocab lists
    // ...
  }, [text, openGlossary, navigateToVocabList]);
  
  // Render markdown with remark-gfm for tables and other GitHub-flavored markdown
  return (
    <div className="markdown-content">
      <div ref={contentRef}>
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            // Custom rendering for tables, links, etc.
            // ...
          }}
        >
          {text}
        </ReactMarkdown>
      </div>
    </div>
  );
};
```

## Data Structures

### Lesson Data

Lessons are modular with each lesson in its own file. There are two supported formats:

#### Legacy Format

```javascript
// src/data/lessons/modules/lesson-1.js
export default {
  id: 'lesson-1',
  title: 'Basic Sentence Structure',
  description: 'Learn about basic sentence structures in te reo Māori.',
  exercise: 'exercise-1',
  content: [
    {
      title: 'Introduction to Te Reo Māori Sentences',
      text: `## Word Order Differences

In te reo Māori, [[ref|sentences|rerenga]] typically follow a different pattern than English.`,
      examples: [
        {
          sentence: 'Kei te ako au i te reo Māori.',
          translation: 'I am learning te reo Māori.',
          breakdown: {
            sentence: [ /* ... */ ],
            clause: [ /* ... */ ],
            phrase: [ /* ... */ ],
            word: [ /* ... */ ]
          }
        }
      ]
    }
  ]
};
```

#### Flexible Elements Format

```javascript
// src/data/lessons/modules/lesson-new-format.js
export default {
  id: 'lesson-new-format',
  title: 'Flexible Content Example',
  description: 'This lesson demonstrates the new flexible content structure.',
  exercise: 'exercise-id',
  content: [
    {
      title: 'Slide Title',
      elements: [
        {
          type: 'text',
          content: '## Markdown content with [[ref|glossary links|term-id]]'
        },
        {
          type: 'note',
          content: 'This note can appear anywhere in the slide!'
        },
        {
          type: 'explanation',
          content: 'Explanation content with *markdown* support'
        },
        {
          type: 'example',
          sentence: 'Kei te ako au i te reo Māori.',
          translation: 'I am learning te reo Māori.',
          breakdown: { /* breakdown object */ },
          note: 'Optional note about this example'
        },
        // More elements in any order...
      ]
    }
  ]
};
```

The lessons are imported and combined in src/data/lessons/index.js:

```javascript
import lesson1 from './modules/lesson-1';
import lessonNewFormat from './modules/lesson-new-format';
// ... other imports

export const lessonsData = [
  lesson1,
  lessonNewFormat,
  // ... other lessons
];
```
```

### Exercise Data

Exercises are also modular with each exercise in its own file:

```javascript
// src/data/exercises/modules/exercise-1.js
export default {
  id: 'exercise-1',
  title: 'Basic Sentence Structure Practice',
  questions: [
    {
      type: 'multiple-choice',
      questionText: 'Which of the following is a correct verbal sentence?',
      options: [ /* ... */ ],
      correctAnswer: 'Kei te haere au ki te kura.',
    },
    {
      type: 'matching',
      questionText: 'Match each term with its function:',
      pairs: [
        { left: 'Kei te', right: 'Present continuous marker' },
        /* ... */
      ]
    }
  ]
};

// The exercises are imported and combined in src/data/exercises/index.js
import exercise1 from './modules/exercise-1';
// ... other imports



### Vocabulary Data

Vocabulary is organized into lists and individual words:

```javascript
// src/data/vocabulary/lists.js - Vocabulary lists
export const vocabularyLists = [
  {
    id: 'common-nouns',
    title: 'Common Nouns',
    description: 'Everyday nouns in te reo Māori',
    wordIds: ['word-1', 'word-2', 'word-3'] // References to words in the word database
  }
];

// src/data/vocabulary/words.js - Word database
const wordDatabase = {
  'word-1': {
    id: 'word-1',
    maori: 'whare',
    english: 'house',
    example: 'He whare nui tēnā.',
    exampleTranslation: 'That is a big house.'
  },
  // ... more words
};
```

export const exercisesData = [
  exercise1,
  // ... other exercises
];
```

### Vocabulary Data

Vocabulary is organized into lists and words with separate modules for maintainability:

```javascript
// src/data/vocabulary/lists.js - List definitions
export const vocabularyLists = [
  {
    id: 'common-verbs',
    title: 'Common Verbs',
    description: 'Everyday verbs in te reo Māori',
    wordIds: ['verb-1', 'verb-2', 'verb-3'] // References to words in the database
  }
];

// src/data/vocabulary/words.js - Word database
const wordDatabase = {
  'verb-1': {
    id: 'verb-1',
    maori: 'haere',
    english: 'to go',
    example: 'Kei te haere au ki te kura.',
    exampleTranslation: 'I am going to school.'
  },
  // ... more words
};
```

### Glossary Data

Glossary terms are modular with each term in its own file:

```javascript
// src/data/glossary/terms/verb-marker.js
export default {
  id: 'verb-marker',
  term: 'Verb Marker',
  maoriTerm: 'Tohu Mahi',
  shortDefinition: 'Words that indicate tense, aspect, and mood.',
  longDefinition: `Detailed explanation with **Markdown** support...`,
  examples: [
    {
      maori: 'Kei te mahi a Tama.',
      english: 'Tama is working.',
      explanation: 'Uses "Kei te" for present continuous.'
    }
  ],
  relatedTerms: ['tense', 'verb', 'aspect']
};

// The terms are imported and combined in src/data/glossary/index.js
import verbMarker from './terms/verb-marker';
// ... other imports

export const glossaryData = [
  verbMarker,
  // ... other terms
];
```

## CSS Structure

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
   
   Additional styles are added for Markdown content rendering, including tables, blockquotes, and code blocks.

2. **Component-specific CSS files** that import and use these variables

3. **Utility classes** for common styling patterns:
   ```css
   .flex { display: flex; }
   .flex-col { flex-direction: column; }
   .items-center { align-items: center; }
   .justify-center { justify-content: center; }
   /* ... */
   ```

## Storage Implementation

User progress is persisted using localStorage:

```javascript
// Save progress
localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));

// Load progress
const savedProgress = localStorage.getItem(STORAGE_KEY);
if (savedProgress) {
  setProgress(JSON.parse(savedProgress));
}
```

Export/import functionality uses base64 encoding:

```javascript
// Export
const progressString = JSON.stringify(progress);
return btoa(progressString);

// Import
const progressString = atob(base64String);
const importedProgress = JSON.parse(progressString);
```

## Known Technical Considerations

1. **Mobile Responsiveness**: The layout adapts for smaller screens by:
   - Stacking horizontal elements
   - Adjusting font sizes
   - Hiding or simplifying certain UI elements

2. **Browser Compatibility**:
   - Uses standard Web APIs supported in modern browsers
   - May require polyfills for older browsers

3. **Scroll Behavior**:
   - Implemented controlled scrolling between lesson slides
   - Uses smooth scrolling for better UX: `window.scrollTo({ top: 0, behavior: 'smooth' })`

4. **Component State**:
   - Uses React's useState for component-local state
   - Uses React Context for application-wide state
   - Uses useEffect for side effects (data loading, localStorage)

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

## Common Technical Tasks

### Adding a New Route

1. Import the component in App.js
2. Add a new Route element in the Routes component
3. Update Header.js to include a navigation link

### Creating a New Component

1. Create a new JS file in the appropriate directory
2. Create a corresponding CSS file
3. Use React hooks for state and side effects
4. Export the component and import where needed

### Implementing a New Feature

1. Identify which components and contexts need modification
2. Update data structures if needed
3. Implement UI changes
4. Add any new state management
5. Test on different screen sizes

## Repository Information

### Local-only Repository

This is a fully local repository without an upstream remote configured. When working with this repository:

- All development happens locally
- There is no remote repository to push changes to
- Version control is maintained for local development history only
- To share code, consider setting up a remote repository or using file transfer methods

### AI Agent Tool Limitations

- **No Git Merge Tool**: The AI agent environment does not have access to a `git merge` tool. While branches can be created, checked out, and committed to, they cannot be merged via AI agent tools. Branch merging must be done by the user outside the AI agent environment.

- **Remote Code Execution**: The `execute_code_via_gemini` function executes code in a remote sandbox environment, not on the local machine. This means:
  - It cannot directly interact with local files or directories
  - It cannot perform local git operations
  - Output from this function does not affect the local repository

### Branching Strategy

Even though this is a local repository, it's still good practice to use branches for feature development:

1. Create a branch for new feature work: `git checkout -b feature-name`
2. Make and commit changes to the branch
3. The user will need to manually merge branches in their local environment

## Troubleshooting Common Issues

1. **Component Not Rendering**:
   - Check if the component is properly imported
   - Verify route configuration
   - Check for conditional rendering logic

2. **State Not Updating**:
   - Verify state update functions are called
   - Check component re-render conditions
   - Verify context providers are present

3. **Styling Issues**:
   - Check CSS specificity
   - Verify CSS file imports
   - Test responsive breakpoints

4. **Data Not Persisting**:
   - Check localStorage calls
   - Verify serialization/deserialization
   - Check for storage quota limits