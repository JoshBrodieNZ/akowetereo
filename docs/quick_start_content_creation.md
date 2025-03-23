# Quick Start Guide: Adding New Content

This guide provides quick instructions for adding new lessons and glossary terms to the te reo Māori Grammar Learning Application.

## Adding a New Lesson in 4 Steps

1. **Copy the template**:
   ```
   cp src/data/lessons/modules/_lesson-template.js src/data/lessons/modules/lesson-X.js
   ```
   (Replace X with the next lesson number)

2. **Edit the new file** with your lesson content, making sure to update:
   - `id` (should match filename)
   - `title` and `description`
   - `content` array with all slides

3. **Import the lesson** in `src/data/lessons/index.js`:
   ```javascript
   import lessonX from './modules/lesson-X';
   ```

4. **Add to the lessons array** in the same file:
   ```javascript
   export const lessonsData = [
     lesson1,
     // other lessons...
     lessonX
   ];
   ```

## Adding a New Glossary Term in 5 Steps

1. **Copy the template**:
   ```
   cp src/data/glossary/terms/_term-template.js src/data/glossary/terms/your-term.js
   ```

2. **Edit the new file** with your term content, making sure to update:
   - `id` (should match filename)
   - `term` and `maoriTerm`
   - `shortDefinition` and `longDefinition`
   - `examples` array
   - `relatedTerms` array

3. **Import the term** in `src/data/glossary/index.js`:
   ```javascript
   import yourTerm from './terms/your-term';
   ```

4. **Add to the glossary array** in the same file:
   ```javascript
   export const glossaryData = [
     // other terms...
     yourTerm
   ];
   ```

5. **Make the term linkable** (optional) by adding it to `glossaryTermsMap` in `src/components/lessons/LessonDetail.js`:
   ```javascript
   const glossaryTermsMap = {
     // existing terms...
     'your term': 'your-term',
     'your terms': 'your-term'
   };
   ```

## Example: Adding a New Lesson

### 1. Create file `src/data/lessons/modules/lesson-2.js`:
```javascript
export default {
  id: 'lesson-2',
  title: 'Pronouns in Te Reo Māori',
  description: 'Learn about personal pronouns and how to use them correctly.',
  exercise: 'exercise-2',
  content: [
    {
      title: 'Introduction to Pronouns',
      text: 'Pronouns are words that substitute for nouns or noun phrases...'
    },
    // More slides...
  ]
};
```

### 2. Update `src/data/lessons/index.js`:
```javascript
import lesson1 from './modules/lesson-1';
import lesson2 from './modules/lesson-2';

export const lessonsData = [
  lesson1,
  lesson2
];
```

## Example: Adding a New Glossary Term

### 1. Create file `src/data/glossary/terms/pronoun.js`:
```javascript
export default {
  id: 'pronoun',
  term: 'Pronoun',
  maoriTerm: 'Tūtohu',
  shortDefinition: 'A word that substitutes for a noun or noun phrase',
  longDefinition: `
    Pronouns in te reo Māori function similarly to English pronouns but with some 
    important differences...
  `,
  examples: [
    {
      maori: 'Kei te haere au ki te kura.',
      english: 'I am going to school.',
      explanation: 'Uses "au" (I) as the first person singular pronoun.'
    }
  ],
  relatedTerms: ['noun-phrase', 'verb-marker']
};
```

### 2. Update `src/data/glossary/index.js`:
```javascript
import verbMarker from './terms/verb-marker';
import pronoun from './terms/pronoun';

export const glossaryData = [
  verbMarker,
  // other terms...
  pronoun
];
```

### 3. Update `LessonDetail.js`:
```javascript
const glossaryTermsMap = {
  // existing terms...
  'pronoun': 'pronoun',
  'pronouns': 'pronoun'
};
```

## Need More Help?

For more detailed instructions, see the full [Content Management Guide](content_management.md).