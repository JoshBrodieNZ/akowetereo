# Te Reo Māori Grammar Learning App - AI Agent Quick Start Guide

This document provides essential information for AI agents to quickly understand and work with this application.

## Project Overview

- **What**: A client-side educational app for learning te reo Māori grammar
- **Core Feature**: Interactive grammar breakdowns with sentence highlighting
- **Tech Stack**: React + Context API + CSS + LocalStorage
- **Content Focus**: Grammar explanations, examples, and interactive exercises

## Repository Information

> **Note**: This is a fully local Git repository without an upstream remote. All development happens locally, and there is no remote repository to push changes to. The AI agent environment has no git merge capability, and the `execute_code_via_gemini` function runs code in a remote environment, not locally.

> **IMPORTANT**: When creating lesson or grammar content, do NOT invent or generate actual te reo Māori educational material. Only create boilerplate code with basic fields filled out as placeholders. Actual educational content should be provided by human language experts.

## Key Files to Examine

1. **Application Structure**:
   - `/src/App.js` - Application structure and routing
   - `/src/data/lessons/modules/` - Individual lesson files
   - `/src/components/lessons/SentenceHighlighter.js` - Core interactive feature

2. **Data Models**:
   - Lessons: Structured content with examples and explanations
   - Exercises: Questions to test understanding
   - Glossary: Reference for grammar terms
   - Progress: User completion tracking

3. **Key Components**:
   - `LessonDetail.js` - Displays individual lesson content
   - `SentenceHighlighter.js` - Core interactive feature
   - `ExerciseView.js` - Manages practice activities
   - `GlossarySidebar.js` - Reference panel for grammar terms

## Common Tasks

### 1. Adding Lesson Content

Example of adding a new lesson:

```javascript
// Create a new file in src/data/lessons/modules/lesson-13.js
export default {
  id: 'lesson-13',
  title: 'New Lesson Title',
  description: 'Brief description of what this lesson covers',
  exercise: 'exercise-13', // Associated exercise ID
  content: [
    {
      title: 'First Slide Title',
      elements: [
        {
          type: 'text',
          content: `## Markdown Supported Heading

Explanation text with grammar concepts and [[ref|glossary links|term-id]]...`
        },
        {
          type: 'example',
          sentence: '[Te reo Māori example sentence placeholder]',
          translation: '[English translation placeholder]',
          breakdown: {
            // Breakdown at different levels
            sentence: [{ text: '[Full sentence placeholder]', explanation: '[Explanation placeholder]', translation: '[Translation placeholder]' }],
            clause: [/* clause breakdowns */],
            phrase: [/* phrase breakdowns */],
            word: [/* word-by-word breakdown */]
          }
        }
      ]
    }
    // More slides...
  ]
}

// Then import and add it in src/data/lessons/index.js
import lesson13 from './modules/lesson-13';

export const lessonsData = [
  // Existing lessons...
  lesson13
];
```

### 2. Creating Exercises

Example of adding a new exercise:

```javascript
// Create a new file in src/data/exercises/modules/exercise-13.js
export default {
  id: 'exercise-13',
  title: 'New Exercise Title',
  questions: [
    {
      type: 'multiple-choice',
      questionText: 'Question prompt here?',
      options: [
        'Option 1',
        'Option 2',
        'Option 3',
        'Option 4'
      ],
      correctAnswer: 'Option 2',
      correctFeedback: 'Great job! This is correct because...',
      incorrectFeedback: 'Not quite. Remember that...'
    },
    // More questions...
  ]
}

// Then import and add it in src/data/exercises/index.js
import exercise13 from './modules/exercise-13';

export const exercisesData = [
  // Existing exercises...
  exercise13
];
```

### 3. Adding Glossary Terms

Example of adding a new grammar term:

```javascript
// Create a new file in src/data/glossary/terms/new-term.js
export default {
  id: 'new-term',
  term: 'Grammar Term',
  maoriTerm: '[Te Reo Māori equivalent placeholder]',
  shortDefinition: 'Brief definition for quick reference',
  longDefinition: `
    Detailed explanation of the grammar concept with **Markdown** support.
    
    Can include multiple paragraphs and formatting.
    
    | Term | Meaning |
    |------|--------|
    | Example | Table support |
  `,
  examples: [
    {
      maori: '[Example in te reo Māori placeholder]',
      english: '[English translation placeholder]',
      explanation: 'Why this example is relevant'
    }
  ],
  relatedTerms: ['related-term-id1', 'related-term-id2']
}

// Then import and add it in src/data/glossary/index.js
import newTerm from './terms/new-term';

export const glossaryData = [
  // Existing terms...
  newTerm
];
```

### 4. Linking Terms in Lessons

To link grammar terms or vocabulary lists in lesson text, use the explicit reference syntax:

```javascript
// In lesson content - for glossary terms
text: `Use the [[ref|term name|term-id]] syntax to link to glossary terms.`

// For vocabulary lists
text: `Use the [[vocab|list name|list-id]] syntax to link to vocabulary lists.`
```

Example:
```javascript
text: `In [[ref|te reo Māori|rerenga]], [[ref|verbal sentences|verbal-sentence]] typically follow a different pattern than English. 

Check out the [[vocab|Common Verbs|common-verbs]] vocabulary list to learn more.`
```

## Design Patterns to Follow

1. **Component Organization**:
   - Component-specific CSS files
   - Logical grouping in directories
   - Modular data structure with separate files for lessons, exercises, and glossary terms

2. **State Management**:
   - Local state with useState for component-specific state
   - Context API for application-wide state

3. **Data Flow**:
   - Props for parent-to-child communication
   - Callbacks for child-to-parent communication
   - Context for global state access

4. **Styling**:
   - Use CSS variables defined in `index.css`
   - Follow established class naming patterns

## Next Steps

For more detailed information, consult these resources:
- `docs/ai-guidance/implementation.md` - Implementation guidelines
- `docs/ai-guidance/content-policy.md` - Content creation boundaries
- `docs/technical/` - Technical documentation
- The component code and comments for specific functionality

Remember to adhere to the content policy regarding te reo Māori material and to follow the incremental implementation approach described in the implementation guidelines.