# Te Reo Māori Grammar Learning App - AI Agent Quick Start Guide

This document provides a rapid orientation for AI agents to start working with this application.

## Project in a Nutshell

- **What**: A client-side educational app for learning te reo Māori grammar
- **Core Feature**: Interactive grammar breakdowns with sentence highlighting
- **Tech Stack**: React + Context API + CSS + LocalStorage
- **Content Focus**: Grammar explanations, examples, and interactive exercises

## First Steps for an AI Agent

1. **Orient yourself** by examining these key files:
   - `/src/App.js` - Application structure and routing
   - `/src/data/lessons/lessonsData.js` - Sample lesson content
   - `/src/components/lessons/SentenceHighlighter.js` - Core interactive feature

2. **Understand the data models**:
   - Lessons: Structured content with examples and explanations
   - Exercises: Questions to test understanding
   - Glossary: Reference for grammar terms
   - Progress: User completion tracking

3. **Key components to analyze**:
   - `LessonDetail.js` - Displays individual lesson content
   - `SentenceHighlighter.js` - Core interactive feature
   - `ExerciseView.js` - Manages practice activities
   - `GlossarySidebar.js` - Reference panel for grammar terms

## Common Tasks You Might Perform

### 1. Adding Lesson Content

Example of adding a new lesson:

```javascript
// In lessonsData.js
export const lessonsData = [
  // Existing lessons...
  {
    id: 'lesson-3',
    title: 'New Lesson Title',
    description: 'Brief description of what this lesson covers',
    exercise: 'exercise-3', // Associated exercise ID
    content: [
      {
        title: 'First Slide Title',
        text: 'Explanation text with grammar concepts...',
        examples: [
          {
            sentence: 'Te reo Māori example sentence',
            translation: 'English translation',
            breakdown: {
              // Breakdown at different levels
              sentence: [{ text: 'Full sentence', explanation: '...', translation: '...' }],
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
]
```

### 2. Creating Exercises

Example of adding a new exercise:

```javascript
// In exercisesData.js
{
  id: 'exercise-3',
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
```

### 3. Adding Glossary Terms

Example of adding a new grammar term:

```javascript
// In glossaryData.js
{
  id: 'term-id',
  term: 'Grammar Term',
  maoriTerm: 'Te Reo Māori equivalent',
  shortDefinition: 'Brief definition for quick reference',
  longDefinition: `
    Detailed explanation of the grammar concept.
    
    Can include multiple paragraphs and formatting.
  `,
  examples: [
    {
      maori: 'Example in te reo Māori',
      english: 'English translation',
      explanation: 'Why this example is relevant'
    }
  ],
  relatedTerms: ['related-term-id1', 'related-term-id2']
}
```

### 4. Linking Terms in Lessons

To link grammar terms in lesson text, use the explicit syntax:

```javascript
// In lesson content
text: 'Use the [[term name|term-id]] syntax to link to glossary terms.'
```

Example:
```javascript
text: 'In [[te reo Māori|rerenga]], [[verbal sentences|verbal-sentence]] typically follow a different pattern than English.'
```

This will display "te reo Māori" and "verbal sentences" as clickable terms that open the glossary to the corresponding entries.

### 5. Adding New Components

Example structure for a new component:

```jsx
// src/components/newfeature/NewComponent.js
import React, { useState } from 'react';
import './NewComponent.css';

const NewComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialValue);
  
  // Component logic...
  
  return (
    <div className="new-component">
      {/* JSX structure */}
    </div>
  );
};

export default NewComponent;
```

## Design Patterns to Follow

1. **Component Organization**:
   - Component-specific CSS files
   - Logical grouping in directories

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

## Content Guidelines

1. **Educational Focus**:
   - Clear, concise explanations
   - Relevant, practical examples
   - Progressive difficulty

2. **Cultural Respect**:
   - Accurate representation of te reo Māori
   - Culturally appropriate content and examples

3. **User Experience**:
   - Bite-sized content chunks
   - Interactive elements for engagement
   - Clear feedback for users

## Need More Detail?

Consult these resources:
- `AI_AGENT_DOCUMENTATION.md` - Comprehensive project overview
- `TECHNICAL_REFERENCE.md` - Detailed technical implementation
- Component code and comments for specific functionality

---

Now you're ready to start enhancing this application! Remember that this is a client-side educational tool focused on providing an interactive grammar learning experience.