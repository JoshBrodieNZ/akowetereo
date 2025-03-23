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
- Renders the base layout (Header, content area, Footer)

```jsx
// Basic structure
function App() {
  return (
    <ProgressProvider>
      <GlossaryProvider>
        <Router>
          <ScrollToTop />
          <div className="app">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/lessons" element={<LessonList />} />
                <Route path="/lessons/:lessonId" element={<LessonDetail />} />
                <Route path="/exercises/:exerciseId" element={<ExerciseView />} />
                <Route path="/vocabulary" element={<Vocabulary />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
            <Footer />
            <GlossarySidebar />
          </div>
        </Router>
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
```

### Lesson Components

#### LessonList.js

Displays all available lessons with their completion status.

#### LessonDetail.js

Renders individual lesson content with:
- Slide navigation
- Glossary term processing
- Example rendering
- Progress tracking

Key functionality:
```jsx
// Process text to add glossary links using explicit syntax: [[term|termId]]
const processTextWithGlossaryTerms = (text) => {
  // Use regex to find all instances of the [[term|termId]] pattern
  // Replace each match with a GlossaryLink component
  // ...
};
```

#### SentenceHighlighter.js

Enables interactive breakdown of example sentences:

```jsx
// Key state
const [selectedLevel, setSelectedLevel] = useState(null);
const [selectedElement, setSelectedElement] = useState(null);
const [showBreakdown, setShowBreakdown] = useState(false);

// Levels available for highlighting
const levels = [
  { id: 'sentence', label: 'Sentence' },
  { id: 'clause', label: 'Clause' },
  { id: 'phrase', label: 'Phrase' },
  { id: 'word', label: 'Word' }
];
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
- Term details view
- Search functionality
- Browse all terms view

#### GlossaryTermDetail.js

Displays detailed information about a grammar term with:
- Explanations
- Examples
- Related terms

#### GlossaryLink.js

Special component that wraps text and opens the glossary sidebar when clicked:

```jsx
const GlossaryLink = ({ termId, children }) => {
  const { openGlossary, findTermById } = useGlossary();
  
  // Check if term exists
  const term = findTermById(termId);
  
  if (!term) {
    return <>{children}</>;
  }
  
  return (
    <span 
      className="glossary-link" 
      onClick={() => openGlossary(termId)} 
      title={`Click to learn more about ${term.term}`}
    >
      <span className="glossary-term-text">{children}</span>
      <span className="glossary-link-icon" aria-hidden="true">ⓘ</span>
    </span>
  );
};
```

## Data Structures

### Lesson Data

```javascript
// lessonsData.js - Basic structure
export const lessonsData = [
  {
    id: 'lesson-1',
    title: 'Basic Sentence Structure',
    description: 'Learn about basic sentence structures in te reo Māori.',
    exercise: 'exercise-1',
    content: [
      {
        title: 'Introduction to Te Reo Māori Sentences',
        text: 'Text content with grammar concepts...',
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
  }
];
```

### Exercise Data

```javascript
// exercisesData.js - Basic structure
export const exercisesData = [
  {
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
  }
];
```

### Glossary Data

```javascript
// glossaryData.js - Basic structure
export const glossaryData = [
  {
    id: 'verb-marker',
    term: 'Verb Marker',
    maoriTerm: 'Tohu Mahi',
    shortDefinition: 'Words that indicate tense, aspect, and mood.',
    longDefinition: 'Detailed explanation...',
    examples: [
      {
        maori: 'Kei te mahi a Tama.',
        english: 'Tama is working.',
        explanation: 'Uses "Kei te" for present continuous.'
      }
    ],
    relatedTerms: ['tense', 'verb', 'aspect']
  }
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
   - Update the exercisesData.js schema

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