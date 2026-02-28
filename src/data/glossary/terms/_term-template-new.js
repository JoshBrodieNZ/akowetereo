// Template for a new glossary term with flexible elements
// To use:
// 1. Copy this file with a new name (e.g., new-term.js)
// 2. Fill in the content
// 3. Import and add to glossaryData array in src/data/glossary/index.js
// 4. Update the termsHierarchy in src/data/glossary/index.js if needed

const template = {
  // Unique identifier for this term - should match filename for consistency
  id: 'term-id',
  
  // The English name for this grammar term
  term: 'Grammar Term',
  
  // The te reo Māori equivalent of this term
  maoriTerm: 'Te Reo Māori Term',
  
  // Brief definition displayed on cards and in quick references
  shortDefinition: 'Brief one-line definition for quick reference',
  
  // Flag to indicate if this is validated content or placeholder/draft content
  validated: false,
  
  // Optional category information
  categoryInfo: 'Part of the X series',
  
  // Flexible content elements that can be arranged in any order
  elements: [
    // Text element for main content
    {
      type: 'text',
      content: `
        Main explanation of the grammar concept. This can be a multi-paragraph 
        detailed explanation with examples and clarifications.
        
        You can include multiple paragraphs by leaving a blank line between them.
        
        Format important points with Markdown:
        
        * Point 1: Explanation
        * Point 2: Explanation
        
        Common usage patterns include:
        1. First pattern
        2. Second pattern
      `
    },
    
    // Example element
    {
      type: 'example',
      maori: 'Te reo Māori example sentence',
      english: 'English translation of the example',
      explanation: 'Explanation of how this example demonstrates the term',
      // Optional breakdown for the sentence analyzer
      breakdown: {
        sentence: [
          {
            text: 'Te reo Māori example sentence',
            explanation: 'Analysis of the complete sentence',
            translation: 'English translation of the example'
          }
        ],
        word: [
          {
            text: 'Te',
            explanation: 'Explanation of this word',
            translation: 'The'
          },
          {
            text: 'reo',
            explanation: 'Explanation of this word',
            translation: 'language'
          },
          // Add more words as needed
        ]
      }
    },
    
    // Note element
    {
      type: 'note',
      content: 'Important note about exceptions or special cases.'
    },
    
    // Explanation element with custom title
    {
      type: 'explanation',
      title: 'Historical Context',
      content: 'Additional explanation about a specific aspect of this grammar concept.'
    },
    
    // Another example
    {
      type: 'example',
      maori: 'Another te reo Māori example',
      english: 'Translation of the second example',
      explanation: 'How this second example shows a different aspect of the concept'
    },
    
    // Closing text
    {
      type: 'text',
      content: 'Concluding information about the grammar concept and its usage.'
    }
  ],
  
  // Related terms - use term IDs that match the ids of other glossary terms
  relatedTerms: ['related-term-1', 'related-term-2']
};

export default template;