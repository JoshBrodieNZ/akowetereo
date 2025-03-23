# Te Reo Māori Grammar Learning Application - AI Agent Documentation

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
│   │   └── lessons/           # Lesson components
│   ├── contexts/              # React Context API providers
│   ├── data/
│   │   ├── exercises/         # Exercise content data
│   │   ├── glossary/          # Grammar reference data
│   │   └── lessons/           # Lesson content data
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
- Explanatory text
- Examples
- Interactive sentence highlighting
- Special grammar term links that connect to the glossary

The lesson data structure (found in `src/data/lessons/lessonsData.js`) follows this pattern:

```javascript
{
  id: 'lesson-id',
  title: 'Lesson Title',
  description: 'Brief description',
  exercise: 'related-exercise-id',
  content: [
    {
      title: 'Slide Title',
      text: 'Explanatory text',
      explanation: 'Additional details',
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

The component (`SentenceHighlighter.js`) displays different parts of the sentence and their explanations based on the selected level.

### 3. Interactive Exercises

Exercises reinforce learning with:
- Multiple-choice questions
- Matching exercises (connecting related terms)
- Immediate feedback
- Score tracking

Exercise data (in `src/data/exercises/exercisesData.js`) follows this structure:

```javascript
{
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
- Can be accessed directly from lesson content via highlighted terms
- Opens as a sidebar without disrupting the lesson flow
- Includes detailed explanations, examples, and related terms

Glossary data (in `src/data/glossary/glossaryData.js`) follows this structure:

```javascript
{
  id: 'term-id',
  term: 'Grammar Term',
  maoriTerm: 'Te Reo Māori equivalent',
  shortDefinition: 'Brief definition',
  longDefinition: 'Detailed explanation',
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
- Local storage persistence
- Import/export via base64 encoding

## State Management

The application uses React Context API for state management:

1. `ProgressContext` - Manages user progress
   - Tracks completed lessons and exercises
   - Handles import/export functionality
   - Persists data to localStorage

2. `GlossaryContext` - Manages the grammar reference
   - Controls the sidebar visibility
   - Manages the currently active term
   - Provides search functionality

## UI/UX Design

The application follows a clean, intuitive design:
- Responsive layout that works on mobile and desktop
- Progress indicators
- Clear navigation
- Interactive elements with appropriate feedback
- Color-coded feedback for exercises

## Working with the Project

### Key Components to Understand

1. `App.js` - Main application component and routing
2. `LessonDetail.js` - Displays individual lessons
3. `SentenceHighlighter.js` - Core feature for grammar breakdown
4. `ExerciseView.js` - Manages exercise interactions
5. `GlossarySidebar.js` - Grammar reference sidebar
6. `ProgressContext.js` - User progress tracking

### Adding Content

To add new educational content:

1. **New Lessons**: Add entries to `lessonsData.js`
2. **New Exercises**: Add entries to `exercisesData.js`
3. **New Grammar Terms**: Add entries to `glossaryData.js`

### Extending Functionality

To add new features:

1. **New Exercise Types**: Create a new component in the exercises directory and update the ExerciseView to support it
2. **New Lesson Features**: Enhance the LessonDetail component
3. **Additional Progress Metrics**: Extend the ProgressContext

## Important Considerations

1. This is a **client-side only** application - all data is stored in the browser
2. Content should be culturally respectful and linguistically accurate
3. The project aims to provide a scaffold for content to be added by language experts
4. Testing on multiple browsers and devices is important for responsive design

## Common Tasks

### Adding a New Lesson

1. Add a new lesson object to `lessonsData.js`
2. Create corresponding exercise in `exercisesData.js` if needed
3. Add any new grammar terms to `glossaryData.js`
4. Update term references in `LessonDetail.js` if needed

### Modifying the UI

1. Global styles are in `src/styles/`
2. Component-specific styles are co-located with components
3. Color variables and design tokens are defined in `index.css`

### Adding New Grammar References

1. Add the term to `glossaryData.js`
2. Add the term mapping in `LessonDetail.js` for automatic linking

## Conclusion

This application provides an interactive platform for learning te reo Māori grammar with features designed for effective language acquisition. When contributing to this project, focus on maintaining the educational integrity and user experience while adding valuable content or features.

As an AI agent, you should be able to extend or modify any aspect of this application with appropriate consideration for the established patterns and structures.