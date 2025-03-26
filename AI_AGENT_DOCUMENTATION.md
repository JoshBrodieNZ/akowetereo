# Te Reo Māori Grammar Learning Application - AI Agent Documentation

> **IMPORTANT CULTURAL GUIDELINE**: When creating lesson or grammar content templates, do NOT invent or generate actual te reo Māori educational material. Only create boilerplate code with basic fields filled out as placeholders. Actual educational content should be provided by human language experts. AI should not be used to create authentic language learning materials.

## Project Overview

This is a client-side application designed for teaching te reo Māori grammar. The application provides interactive lessons on different grammar topics with examples, sentence highlighting capabilities, and exercises for practice.

### Core Objectives

1. Create a fully client-side application (no server component)
2. Provide structured lessons on te reo Māori grammar
3. Allow sentence highlighting at various levels (sentence/phrase/clause/word)
4. Include interactive exercises for practice
5. Track user progress using local storage
6. Support import/export of user progress

## Project Structure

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
│   │   │   ├── modules/       # Individual exercise files
│   │   │   └── index.js       # Exports combined exercises
│   │   ├── glossary/          # Grammar reference data
│   │   │   ├── terms/         # Individual glossary term files
│   │   │   └── index.js       # Exports combined terms
│   │   ├── lessons/           # Lesson content data
│   │   │   ├── modules/       # Individual lesson files
│   │   │   └── index.js       # Exports combined lessons
│   │   └── vocabulary/        # Vocabulary data
│   │       ├── lists.js       # Vocabulary list definitions
│   │       ├── words.js       # Word database
│   │       └── index.js       # Exports vocabulary functionality
│   ├── hooks/                 # Custom React hooks
│   ├── styles/                # Global CSS
│   ├── utils/                 # Utility functions
│   ├── App.js                 # Main application component
│   └── index.js               # Entry point
├── package.json               # Dependencies and scripts
└── docs/                      # Project documentation
```

## Key Features

### 1. Lesson System

Lessons are structured content that teach grammar concepts. Each lesson consists of multiple slides with:
- Explanatory text with Markdown support
- Examples
- Interactive sentence highlighting
- Special reference links that connect to glossary terms or vocabulary lists

Lesson data is now modular, with each lesson in its own file in `src/data/lessons/modules/`. The lessons are imported and combined in `src/data/lessons/index.js`. Each lesson follows this pattern:

```javascript
// In src/data/lessons/modules/lesson-id.js
export default {
  id: 'lesson-id',
  title: 'Lesson Title',
  description: 'Brief description',
  exercise: 'related-exercise-id',
  content: [
    {
      title: 'Slide Title',
      text: `## Markdown support

Explanatory text with **formatting** and [[ref|glossary links|term-id]] or [[vocab|vocabulary links|vocab-list-id]].`,
      explanation: 'Additional details with Markdown support',
      examples: [
        {
          sentence: 'Te reo Māori example sentence',
          translation: 'English translation',
          breakdown: {
            sentence: [{ text, explanation, translation }],
            clause: [{ text, explanation, translation }],
            phrase: [{ text, explanation, translation }],
            word: [{ text, explanation, translation }]
          }
        }
      ],
      note: 'Additional information (optional)'
    }
  ]
}
```

### 2. Sentence Highlighting

A core feature that allows users to break down example sentences at different grammatical levels:
- Sentence level
- Clause level
- Phrase level
- Word level

These levels are now made optional - if a level doesn't have breakdown data, it won't be shown in the UI. The component (`SentenceHighlighter.js`) starts collapsed with an "Analyse this sentence" button and expands when clicked to show the interactive analysis tool. The explanations also support Markdown content with glossary term references.

### 3. Interactive Exercises

Exercises reinforce learning with:
- Multiple-choice questions
- Matching exercises (connecting related terms)
- Immediate feedback
- Score tracking

Exercise data is now modular, with exercises defined in separate files in `src/data/exercises/modules/` and combined in `index.js`. Each exercise follows this structure:

```javascript
// In src/data/exercises/modules/exercise-id.js
export default {
  id: 'exercise-id',
  title: 'Exercise Title',
  questions: [
    {
      type: 'multiple-choice',
      questionText: 'Question text',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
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

### 4. Grammar Reference (Glossary)

A comprehensive reference of grammar terms that:
- Can be accessed directly from lesson content via highlighted reference links using the `[[ref|display text|term-id]]` syntax
- Opens as a sidebar without disrupting the lesson flow
- Includes detailed explanations with Markdown support, examples, and related terms

Glossary data is now modular, with each term in its own file in `src/data/glossary/terms/`. The terms are imported and combined in `src/data/glossary/index.js`. Each term follows this structure:

```javascript
// In src/data/glossary/terms/term-id.js
export default {
  id: 'term-id',
  term: 'Grammar Term',
  maoriTerm: 'Te Reo Māori equivalent',
  shortDefinition: 'Brief definition',
  longDefinition: `Detailed explanation with **Markdown** support.
  
  Multiple paragraphs and formatting are supported.`,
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

### 5. Progress Tracking

User progress is tracked with:
- Completed lessons and exercises
- Scores on exercises
- Current position in lessons
- Vocabulary learning progress (known words)
- Local storage persistence
- Import/export via base64 encoding

## State Management

The application uses React Context API for state management:

1. `ProgressContext` - Manages user progress
   - Tracks completed lessons and exercises
   - Tracks vocabulary learning progress
   - Handles import/export functionality
   - Persists data to localStorage

2. `GlossaryContext` - Manages the grammar reference
   - Controls the sidebar visibility and expanded state
   - Manages the currently active term
   - Provides search functionality
   
3. Custom hooks like `useVocabulary` to provide vocabulary-specific functionality

## UI/UX Design

The application follows a clean, intuitive design:
- Responsive layout that works on mobile and desktop
- Progress indicators
- Clear navigation
- Interactive elements with appropriate feedback
- Color-coded feedback for exercises

## Working with the Project

### Documentation Resources

To understand the project thoroughly, refer to the documentation in the docs directory:

1. `docs/index.md` - Documentation index and overview
2. `docs/architecture.md` - Detailed component architecture
3. `docs/project_summary.md` - Concise project summary
4. `docs/vocabulary_architecture.md` - Vocabulary system architecture
5. `docs/tasks.md` - Task tracking and status

### Key Components to Understand

1. `App.js` - Main application component and routing
2. `LessonDetail.js` - Displays individual lessons with Markdown support
3. `SentenceHighlighter.js` - Core feature for grammar breakdown
4. `ExerciseView.js` - Manages exercise interactions
5. `GlossarySidebar.js` - Grammar reference sidebar
6. `ProgressContext.js` - User progress tracking
7. `GlossaryContext.js` - Grammar reference state management
8. `MarkdownWithGlossary.js` - Renders Markdown content with special link handling for glossary and vocabulary references
9. Components in the `vocabulary` directory for flashcard functionality

### Adding Content

To add new educational content:

1. **New Lessons**: Add new files to `src/data/lessons/modules/` and import them in `index.js`
2. **New Exercises**: Add new files to `src/data/exercises/modules/` and import them in `index.js`
3. **New Grammar Terms**: Add new files to `src/data/glossary/terms/` and import them in `index.js`
4. **New Vocabulary Lists**: Add new lists to `src/data/vocabulary/lists.js` and words to `src/data/vocabulary/words.js`

### Extending Functionality

To add new features:

1. **New Exercise Types**: Create a new component in the exercises directory and update the ExerciseView to support it
2. **New Lesson Features**: Enhance the LessonDetail component
3. **Additional Progress Metrics**: Extend the ProgressContext

## Important Considerations

1. This is a **client-side only** application - all data is stored in the browser
2. Content should be culturally respectful and linguistically accurate
3. The project aims to provide a scaffold for content to be added by language experts
4. When creating code templates for lessons or glossary terms, only provide structure with placeholder text (e.g., "[Insert te reo Māori sentence here]") - never generate actual language content
5. Testing on multiple browsers and devices is important for responsive design
6. The application now uses React Markdown with remark-gfm for rendering Markdown content
7. The special syntax `[[ref|display text|term-id]]` and `[[vocab|display text|list-id]]` is used for creating interactive links

## Common Tasks

### Adding a New Lesson

1. Create a new file in `src/data/lessons/modules/` (e.g., `lesson-13.js`)
2. Export a lesson object with the required structure
3. Import and add it to the `lessonsData` array in `src/data/lessons/index.js`
4. Create corresponding exercise if needed
5. Add any new grammar terms as needed
6. Use the `[[ref|display text|term-id]]` syntax in lesson content to link to glossary terms
7. Use the `[[vocab|display text|list-id]]` syntax to link to vocabulary lists

### Modifying the UI

1. Global styles are in `src/styles/`
2. Component-specific styles are co-located with components
3. Color variables and design tokens are defined in `index.css`

### Adding New Grammar References

1. Add a new term file to `src/data/glossary/terms/`
2. Import and add it to the `glossaryData` array in `src/data/glossary/index.js`
3. Reference the term in lesson content using the `[[ref|display text|term-id]]` syntax

## Repository Information

This is a fully local Git repository without an upstream remote configured. Key points to know:

- All development happens on the local machine
- There is no remote repository to push changes to
- Branches are used for local development only
- For version control, branches should be managed locally

### Tool Limitations

- **No Git Merge Tool**: The AI agent environment does not have access to a `git merge` tool, so branches cannot be automatically merged. Merge operations would need to be performed manually by the user.
- **Remote Code Execution**: The `execute_code_via_gemini` function runs code in a remote execution environment, not locally. This means it cannot access or modify local files directly.

When making changes, follow these steps:
1. Create a branch for your work: `git checkout -b branch-name`
2. Make and commit your changes
3. When complete, the user will need to merge branches manually in their local environment

## Conclusion

This application provides an interactive platform for learning te reo Māori grammar with features designed for effective language acquisition. When contributing to this project, focus on maintaining the educational integrity and user experience while adding valuable content or features.

As an AI agent, you should be able to extend or modify any aspect of this application with appropriate consideration for the established patterns and structures.