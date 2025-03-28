# Te Reo Māori Grammar Learning App - AI Agent Quick Start Guide

> **Note**: This is a fully local Git repository without an upstream remote. All development happens locally, and there is no remote repository to push changes to. The AI agent environment has no git merge capability, and the `execute_code_via_gemini` function runs code in a remote environment, not locally.

> **IMPORTANT**: When creating lesson or grammar content, do NOT invent or generate actual te reo Māori educational material. Only create boilerplate code with basic fields filled out as placeholders. Actual educational content should be provided by human language experts.

This document provides a rapid orientation for AI agents to start working with this application.

## Project in a Nutshell

- **What**: A client-side educational app for learning te reo Māori grammar
- **Core Feature**: Interactive grammar breakdowns with sentence highlighting
- **Tech Stack**: React + Context API + CSS + LocalStorage
- **Content Focus**: Grammar explanations, examples, and interactive exercises

## First Steps for an AI Agent

1. **Orient yourself** by examining these key files:
   - `/src/App.js` - Application structure and routing
   - `/src/data/lessons/modules/` - Individual lesson files
   - `/src/components/lessons/SentenceHighlighter.js` - Core interactive feature

2. **Understand the data models**:
   - Lessons: Structured content with examples and explanations
   - Exercises: Questions to test understanding
   - Glossary: Reference for grammar terms
   - Progress: User completion tracking

3. **Key components to analyse**:
   - `LessonDetail.js` - Displays individual lesson content
   - `SentenceHighlighter.js` - Core interactive feature
   - `ExerciseView.js` - Manages practice activities
   - `GlossarySidebar.js` - Reference panel for grammar terms

## Package Management Best Practices

AI agents should always favor using existing, well-maintained packages instead of implementing complex custom solutions, especially for text parsing, data transformations, or specialized functionality.

1. **Identify Existing Solutions**:
   - Before implementing a custom solution, check if there's an existing package that solves the problem
   - Look for well-maintained packages with good documentation and community support

2. **Recommend Package Installation**:
   - If a package would solve a problem better than custom code, recommend it explicitly
   - Update package.json and instruct the user to run `npm install`

3. **Avoid Reinventing the Wheel**:
   - Especially avoid custom implementations of:
     - Text parsing/regex-based parsers when standard parsers exist
     - Data format conversions (like HTML to Markdown)
     - Complex algorithms with established solutions

4. **Example: Using a Package vs. Custom Implementation**:

   ❌ **Avoid custom regex-based parsing**:
   ```javascript
   // DON'T implement complex regex parsing
   function htmlToMarkdown(html) {
     return html
       .replace(/<h1>([\s\S]*?)<\/h1>/g, '# $1\n')
       .replace(/<p>([\s\S]*?)<\/p>/g, '$1\n\n')
       // Many more error-prone regex replacements
   }
   ```

   ✅ **DO use an existing package**:
   ```javascript
   // Update package.json to include: "html-to-markdown": "^1.0.0"
   // Then tell user: "Please run 'npm install' to add the html-to-markdown package"
   
   import { convert } from 'html-to-markdown';
   
   function processContent(html) {
     return convert(html, { /* options */ });
   }
   ```

## Common Tasks You Might Perform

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
      text: `## Markdown Supported Heading

Explanation text with grammar concepts and [[ref|glossary links|term-id]]...`,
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
  maoriTerm: 'Te Reo Māori equivalent',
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
      maori: 'Example in te reo Māori',
      english: 'English translation',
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

This will display "te reo Māori" and "verbal sentences" as clickable terms that open the glossary to the corresponding entries, and "Common Verbs" as a link to that vocabulary list.

### 5. Adding Example Breakdown Structure

Example sentences can include multi-level grammatical breakdowns:

```javascript
breakdown: {
  // Sentence level analysis
  sentence: [
    {
      text: "Kei te ako au i te reo Māori",
      explanation: "This is a verbal sentence using the present continuous form 'kei te'.",
      translation: "I am learning te reo Māori"
    }
  ],
  // Clause level analysis
  clause: [
    {
      text: "Kei te ako au",
      explanation: "The main clause showing the subject performing the action.",
      translation: "I am learning"
    },
    {
      text: "i te reo Māori",
      explanation: "The object clause showing what is being learned.",
      translation: "te reo Māori"
    }
  ],
  // Phrase level analysis (can include structure data)
  phrase: [
    {
      text: "Kei te ako",
      explanation: "The verb phrase with present continuous marker.",
      translation: "am learning",
      structure: {
        preposed: "Kei te",
        nucleus: "ako",
        postposed: null
      }
    },
    {
      text: "i te reo Māori",
      explanation: "The direct object phrase.",
      translation: "te reo Māori"
    }
  ],
  // Word level analysis
  word: [
    {
      text: "Kei te",
      explanation: "Present continuous tense marker.",
      translation: "am/is/are (continuous)"
    },
    {
      text: "ako",
      explanation: "Verb meaning 'to learn' or 'to teach'.",
      translation: "learn/study"
    },
    // Additional words...
  ]
}
```

### 6. Adding New Components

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

## Content Guidelines

1. **Educational Focus**:
   - Clear, concise explanations with proper Markdown formatting
   - Relevant, practical examples
   - Progressive difficulty
   - Use reference links to connect related concepts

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
- `docs/ai_guidance/implementation_guidelines.md` - Guidelines for implementation approaches
- Component code and comments for specific functionality

---

Now you're ready to start enhancing this application! Remember that this is a client-side educational tool focused on providing an interactive grammar learning experience.

## Local Repository Workflow

Since this is a local-only repository (no remote upstream) with AI agent limitations:

1. Create branches for new work: `git checkout -b feature-name`
2. Make and commit your changes to the branch
3. **Important**: The AI agent cannot merge branches (no `git merge` tool available)
4. Keep documentation updated as the application evolves
5. Users will need to manually merge branches in their local environment