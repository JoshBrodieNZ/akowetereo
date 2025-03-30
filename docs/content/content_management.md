# Content Management Guide

This comprehensive guide provides instructions for creating and managing educational content in the te reo Māori Grammar Learning Application.

## Content Organization

The application uses a modular structure that separates different types of content:

```
src/
└── data/
    ├── lessons/            # Lesson content
    │   ├── index.js        # Combines and exports all lessons
    │   ├── streams.js      # Defines lesson streams (levels)
    │   └── modules/        # Individual lesson files
    │       ├── _lesson-template.js   # Template for new lessons
    │       ├── lesson-1.js           # Individual lesson file
    │       └── curriculum/           # Curriculum-based lessons
    ├── exercises/          # Exercise content
    │   ├── index.js        # Combines and exports all exercises
    │   └── modules/        # Individual exercise files
    ├── glossary/           # Grammar reference
    │   ├── index.js        # Combines and exports all terms
    │   └── terms/          # Individual glossary term files
    └── vocabulary/         # Vocabulary content
        ├── lists.js        # Vocabulary list definitions
        ├── words.js        # Word database
        └── index.js        # Exports vocabulary functionality
```

## Creating New Content

### Lessons

#### Step 1: Create a new lesson file

Create a new JavaScript file in `src/data/lessons/modules/` using the template as a starting point:

```bash
cp src/data/lessons/modules/_lesson-template.js src/data/lessons/modules/lesson-new.js
```

#### Step 2: Edit the lesson content

Update the new file with your lesson content:

```javascript
// src/data/lessons/modules/lesson-new.js
export default {
  id: 'lesson-new',           // Unique identifier (should match filename)
  title: 'Lesson Title',      // Display title
  description: 'Brief description of what this lesson covers',
  exercise: 'exercise-id',    // Associated exercise ID (optional)
  tags: ['grammar', 'beginner'], // Categorization tags
  level: 1,                   // Difficulty level (1-5)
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
          type: 'explanation',
          content: 'Additional details with **markdown** formatting'
        },
        {
          type: 'example',
          sentence: '[Te reo Māori example sentence placeholder]',
          translation: '[English translation placeholder]',
          breakdown: {
            // Optional breakdown levels - include only those needed
            sentence: [
              {
                text: '[Full sentence placeholder]',
                explanation: '[Explanation of the whole sentence]',
                translation: '[Sentence translation]'
              }
            ],
            clause: [
              {
                text: '[Clause example]',
                explanation: '[Clause explanation]',
                translation: '[Clause translation]'
              }
              // Multiple clauses as needed
            ],
            phrase: [
              {
                text: '[Phrase example]',
                explanation: '[Phrase explanation]',
                translation: '[Phrase translation]',
                structure: {
                  preposed: '[Elements before the nucleus]',
                  nucleus: '[Core of the phrase]',
                  postposed: '[Elements after the nucleus]'
                }
              }
              // Multiple phrases as needed
            ],
            word: [
              {
                text: '[Word example]',
                explanation: '[Word explanation]',
                translation: '[Word translation]'
              }
              // One entry per word
            ]
          }
        },
        {
          type: 'note',
          content: 'Optional note with additional information'
        }
      ]
    },
    // Additional slides...
  ]
};
```

#### Step 3: Register the lesson

Import and add the lesson in `src/data/lessons/index.js`:

```javascript
import lessonNew from './modules/lesson-new';

export const lessonsData = [
  // Existing lessons...
  lessonNew
];
```

#### Step 4: Add the lesson to a stream (optional)

To add the lesson to a stream (curriculum level), update `src/data/lessons/streams.js`:

```javascript
export const streamsData = [
  {
    id: 'stream-1',
    title: 'Stream Title',
    description: 'Stream description',
    lessons: [
      // Existing lessons...
      'lesson-new'  // Add your lesson ID here
    ]
  }
  // Other streams...
];
```

### Exercises

#### Step 1: Create a new exercise file

Create a new JavaScript file in `src/data/exercises/modules/`:

```bash
cp src/data/exercises/modules/_exercise-template.js src/data/exercises/modules/exercise-new.js
```

#### Step 2: Edit the exercise content

Update the file with your exercise content:

```javascript
// src/data/exercises/modules/exercise-new.js
export default {
  id: 'exercise-new',         // Unique identifier (should match filename)
  title: 'Exercise Title',    // Display title
  questions: [
    {
      type: 'multiple-choice',
      questionText: 'What is the correct form of...?',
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
    {
      type: 'matching',
      questionText: 'Match each term with its meaning:',
      pairs: [
        { left: 'Term 1', right: 'Definition 1' },
        { left: 'Term 2', right: 'Definition 2' },
        { left: 'Term 3', right: 'Definition 3' },
        { left: 'Term 4', right: 'Definition 4' }
      ]
    }
    // Additional questions...
  ]
};
```

#### Step 3: Register the exercise

Import and add the exercise in `src/data/exercises/index.js`:

```javascript
import exerciseNew from './modules/exercise-new';

export const exercisesData = [
  // Existing exercises...
  exerciseNew
];
```

### Glossary Terms

#### Step 1: Create a new glossary term file

Create a new JavaScript file in `src/data/glossary/terms/`:

```bash
cp src/data/glossary/terms/_term-template.js src/data/glossary/terms/new-term.js
```

#### Step 2: Edit the term content

Update the file with your glossary term content:

```javascript
// src/data/glossary/terms/new-term.js
export default {
  id: 'new-term',             // Unique identifier (should match filename)
  term: 'Grammar Term',       // English term
  maoriTerm: '[Te Reo Māori equivalent placeholder]',
  shortDefinition: 'Brief definition for quick reference',
  
  // Optional hierarchical structure
  parentTerm: 'parent-term',  // Parent term ID 
  hierarchyLevel: 2,          // Level in the hierarchy
  breadcrumbPath: ['grandparent-term', 'parent-term'], // Path in hierarchy
  isParent: true,             // Whether this term has child terms
  childTerms: ['child-term-1', 'child-term-2'], // Child term IDs
  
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
    // Additional examples...
  ],
  relatedTerms: ['related-term-1', 'related-term-2']
};
```

#### Step 3: Register the term

Import and add the term in `src/data/glossary/index.js`:

```javascript
import newTerm from './terms/new-term';

export const glossaryData = [
  // Existing terms...
  newTerm
];
```

### Vocabulary

#### Step 1: Add new words to the database

Add new words to the word database in `src/data/vocabulary/words.js`:

```javascript
const wordDatabase = {
  // Existing words...
  'new-word-id': {
    id: 'new-word-id',
    maori: '[Māori word placeholder]',
    english: '[English translation placeholder]',
    partOfSpeech: 'noun',     // Optional part of speech
    notes: 'Any special notes',
    example: '[Example sentence placeholder]',
    exampleTranslation: '[Example translation placeholder]'
  }
};
```

#### Step 2: Create or update vocabulary lists

Update or add vocabulary lists in `src/data/vocabulary/lists.js`:

```javascript
export const vocabularyLists = [
  // Existing lists...
  {
    id: 'new-list',
    title: 'List Title',
    description: 'Description of this word list',
    tags: ['beginner', 'common-words'],
    wordIds: [
      'existing-word-id',
      'new-word-id'
      // Other word IDs...
    ]
  }
];
```

## Content Features and Formatting

### Slide Elements

The flexible slide structure supports these element types:

1. **Text**:
   ```javascript
   {
     type: 'text',
     content: 'Markdown-formatted text content'
   }
   ```

2. **Explanation**:
   ```javascript
   {
     type: 'explanation',
     content: 'Explanation content with markdown support'
   }
   ```

3. **Example**:
   ```javascript
   {
     type: 'example',
     sentence: 'Example sentence',
     translation: 'Translation',
     breakdown: { /* breakdown object */ },
     note: 'Optional note about this example'
   }
   ```

4. **Note**:
   ```javascript
   {
     type: 'note',
     content: 'Note content with markdown support'
   }
   ```

### Special Link Syntax

Lesson content supports special link syntax for glossary terms and vocabulary:

1. **Glossary References**:
   ```
   [[ref|display text|term-id]]
   ```
   Example: `[[ref|verbal markers|pumahi]]`

2. **Vocabulary References**:
   ```
   [[vocab|display text|list-id]]
   ```
   Example: `[[vocab|Common Verbs|common-verbs]]`

### Markdown Support

The application supports GitHub-flavored Markdown with these features:

- Headings (`#`, `##`, `###`, etc.)
- Emphasis (`*italic*`, `**bold**`)
- Lists (ordered and unordered)
- Links (`[text](url)`)
- Images (`![alt](src)`)
- Blockquotes (`> quote`)
- Code blocks and inline code (`` `code` ``)
- Tables with the following syntax:
  ```
  | Header 1 | Header 2 |
  |----------|----------|
  | Cell 1   | Cell 2   |
  ```

## Best Practices

### Content Organization

1. **Progressive Learning Path**:
   - Organize lessons in a logical progression from simple to complex
   - Group related concepts within streams
   - Ensure each lesson builds on previous knowledge

2. **Consistent Terminology**:
   - Use consistent terminology across all content
   - Link to glossary terms to explain concepts
   - Maintain consistent translations

3. **Clear Examples**:
   - Use clear, contextually relevant examples
   - Provide thorough breakdowns of examples
   - Include variations to demonstrate flexibility

### Technical Guidelines

1. **File Naming**:
   - Use kebab-case for all file names (`term-name.js`, not `termName.js`)
   - Lesson files should be `lesson-[number].js` or `lesson-[descriptive-name].js`
   - Term files should be descriptive of the term: `verbal-marker.js`

2. **ID Consistency**:
   - IDs should match filenames (`lesson-1` for `lesson-1.js`)
   - IDs should be unique across the application
   - Use consistent ID patterns

3. **Cultural Sensitivity**:
   - Ensure all te reo Māori content is linguistically accurate
   - Respect cultural context in examples
   - Use appropriate language and contexts

## ⚠️ Important Note on AI Content

**AI tools should NOT be used to generate educational content about te reo Māori.**

When creating placeholder content:
- Mark placeholder te reo content clearly: `[Te reo Māori placeholder]`
- Use simple examples with [placeholder] markers
- Expect human language experts to provide the actual content

## Troubleshooting

### Common Issues

1. **Content not appearing**:
   - Check that you've imported and registered the content in the appropriate index.js file
   - Verify that IDs are unique and correctly referenced

2. **Glossary links not working**:
   - Ensure term IDs in links match actual term IDs
   - Check for typos in the reference syntax: `[[ref|text|id]]`

3. **Markdown not rendering correctly**:
   - Verify markdown syntax is correct
   - Check for missing closing tags or delimiters

### Getting Help

If you encounter issues not covered in this guide:
1. Check the example files for reference
2. Review the code comments for additional information
3. Consult the technical documentation for implementation details