# Content Management

This document provides instructions for managing educational content in the te reo Māori Grammar Learning Application.

## Modular Content Structure

The application uses a modular structure for educational content, allowing lessons and glossary terms to be maintained in individual files rather than a single large data file.

### Directory Structure

```
src/
└── data/
    ├── lessons/
    │   ├── index.js           # Exports all lessons and utility functions
    │   └── modules/           # Directory for individual lesson files
    │       ├── lesson-1.js    # Individual lesson file
    │       └── [more lesson files]
    └── glossary/
        ├── index.js           # Exports all glossary terms and utility functions
        └── terms/             # Directory for individual glossary term files
            ├── verb-marker.js # Individual glossary term file
            └── [more term files]
```

## Adding New Lessons

1. **Create a new lesson file**:
   
   Create a new JavaScript file in `src/data/lessons/modules/` (e.g., `lesson-2.js`).
   
   Follow this template:

   ```javascript
   // src/data/lessons/modules/lesson-2.js
   export default {
     id: 'lesson-2',             // Unique identifier
     title: 'Your Lesson Title',
     description: 'Brief description of the lesson',
     exercise: 'exercise-2',     // Associated exercise ID
     content: [
       {
         title: 'Slide Title',
         text: 'Slide content with grammar explanations',
         examples: [
           {
             sentence: 'Te reo Māori example sentence',
             translation: 'English translation',
             breakdown: {
               sentence: [ /* sentence level breakdown */ ],
               clause: [ /* clause level breakdown */ ],
               phrase: [ /* phrase level breakdown */ ],
               word: [ /* word level breakdown */ ]
             }
           }
         ]
       },
       // Additional slides...
     ]
   };
   ```

2. **Register the lesson in the index file**:
   
   Open `src/data/lessons/index.js` and:
   
   - Import your new lesson file
   - Add it to the `lessonsData` array

   ```javascript
   import lesson1 from './modules/lesson-1';
   import lesson2 from './modules/lesson-2';  // Import your new lesson

   export const lessonsData = [
     lesson1,
     lesson2,  // Add your new lesson to the array
     // more lessons...
   ];
   ```

3. **Add associated exercise** (if needed):
   
   If your lesson includes exercises, you'll need to add the exercise in the exercises system as well.

## Adding New Glossary Terms

1. **Create a new glossary term file**:
   
   Create a new JavaScript file in `src/data/glossary/terms/` (e.g., `new-term.js`).
   
   Follow this template:

   ```javascript
   // src/data/glossary/terms/new-term.js
   export default {
     id: 'new-term',            // Unique identifier
     term: 'New Term',          // English term
     maoriTerm: 'Kupu Hou',     // Te reo Māori equivalent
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
       // More examples...
     ],
     relatedTerms: ['related-term-id1', 'related-term-id2']
   };
   ```

2. **Register the term in the index file**:
   
   Open `src/data/glossary/index.js` and:
   
   - Import your new term file
   - Add it to the `glossaryData` array

   ```javascript
   import verbMarker from './terms/verb-marker';
   import newTerm from './terms/new-term';  // Import your new term

   export const glossaryData = [
     verbMarker,
     newTerm,  // Add your new term to the array
     // more terms...
   ];
   ```

3. **Make the term linkable in lessons** (optional):
   
   To automatically link this term when it appears in lesson content, add it to the `glossaryTermsMap` in `src/components/lessons/LessonDetail.js`:

   ```javascript
   const glossaryTermsMap = {
     // Existing terms...
     'new term': 'new-term',
     'new terms': 'new-term'  // Include common variations
   };
   ```

## Content Guidelines

### Lessons

- **Logical Progression**: Arrange slides in a logical sequence from basic to complex
- **Clear Examples**: Provide clear examples with translations and breakdowns
- **Links to Terminology**: Use terminology that exists in the glossary
- **Consistent Style**: Maintain consistent writing style and terminology

### Glossary Terms

- **Comprehensive Definitions**: Include both short and detailed definitions
- **Relevant Examples**: Provide multiple examples showing term usage
- **Related Terms**: Link to other related terms for cross-referencing
- **Linguistic Accuracy**: Ensure all te reo Māori content is linguistically accurate

## Best Practices

1. **Naming Conventions**:
   - Lesson files: `lesson-[number].js` or `lesson-[descriptive-name].js`
   - Glossary term files: `[term-name].js` (kebab-case)

2. **ID Consistency**:
   - Lesson IDs should match filename: `lesson-1` for `lesson-1.js`
   - Term IDs should match filename: `verb-marker` for `verb-marker.js`

3. **Version Control**:
   - Make content updates in feature branches
   - Include descriptive commit messages

4. **Content Review**:
   - Have content reviewed by subject matter experts
   - Test new content in the application before merging

## Troubleshooting

**Issue**: Lesson or glossary term not appearing
**Solution**: Check that you've imported and added the module to the appropriate array in the index.js file

**Issue**: Glossary links not working
**Solution**: Verify term ID in glossaryTermsMap matches the term's actual ID