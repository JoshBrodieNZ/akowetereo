# Glossary Terms

This directory contains individual glossary term definitions for the te reo Māori Grammar Learning Application.

## How to Add a New Term

1. Create a new file using the term name in kebab-case (e.g., `new-grammar-term.js`)
2. Use the `_term-template.js` file as a starting point
3. Fill in all the required fields with your term definition
4. Import and add your new term to the array in `src/data/glossary/index.js`
5. If you want this term to be linkable in lessons, add it to the `glossaryTermsMap` in `src/components/lessons/LessonDetail.js`

## Structure

Each glossary term module should export a default object with the following structure:

```javascript
export default {
  id: 'term-id',               // Unique identifier
  term: 'English Term',        // Term in English
  maoriTerm: 'Māori Term',     // Term in te reo Māori
  shortDefinition: '...',      // Brief one-line definition
  longDefinition: `...`,       // Detailed explanation (supports markdown-like formatting)
  examples: [
    {
      maori: '...',            // Example in te reo Māori
      english: '...',          // English translation
      explanation: '...'       // How this example demonstrates the concept
    }
  ],
  relatedTerms: ['term-id-1', 'term-id-2'] // Related glossary terms
}
```

## Best Practices

1. Include both English and te reo Māori terms
2. Provide clear, concise short definitions for quick reference
3. Make long definitions comprehensive with examples and clarifications
4. Include multiple examples showing different aspects of the concept
5. Link to related terms to help users build connections between concepts
6. Use consistent linguistic terminology throughout all terms
7. Ensure linguistic accuracy in all examples and translations