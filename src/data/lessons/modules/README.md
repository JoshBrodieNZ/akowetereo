# Lesson Modules

This directory contains individual lesson modules for the te reo Māori Grammar Learning Application.

## How to Add a New Lesson

1. Create a new file using the naming convention `lesson-X.js` where X is a sequential number or descriptive name
2. Use the `_lesson-template.js` file as a starting point
3. Fill in all the required fields with your lesson content
4. Import and add your new lesson to the array in `src/data/lessons/index.js`

## Structure

Each lesson module should export a default object with the following structure:

```javascript
export default {
  id: 'lesson-id',         // Unique identifier
  title: 'Lesson Title',   // Display title
  description: 'Description', // Brief description
  exercise: 'exercise-id', // Related exercise (optional)
  content: [
    // Array of slides
    {
      title: 'Slide Title',
      text: 'Slide content',
      explanation: '...',  // Optional
      examples: [          // Optional
        {
          sentence: '...',
          translation: '...',
          breakdown: {
            // Different levels of grammatical breakdown
            sentence: [...],
            clause: [...],
            phrase: [...],
            word: [...]
          }
        }
      ]
    }
  ]
}
```

## Best Practices

1. Keep content focused on a single grammar concept or related concepts
2. Include varied examples with full breakdowns
3. Use consistent terminology that matches the glossary
4. Break content into logical, digestible slides
5. Include both explanatory text and interactive examples
6. Consider the difficulty progression through the course