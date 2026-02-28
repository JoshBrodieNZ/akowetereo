// Template for a new glossary term
// To use:
// 1. Copy this file with a new name (e.g., new-term.js)
// 2. Fill in the content
// 3. Import and add to glossaryData array in src/data/glossary/index.js
// 4. Add to glossaryTermsMap in LessonDetail.js to enable automatic linking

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
  
  // Detailed explanation of the grammar concept
  longDefinition: `
    Full explanation of the grammar concept. This can be a multi-paragraph 
    detailed explanation with examples and clarifications.
    
    You can include multiple paragraphs by leaving a blank line between them.
    
    Format important points with formatting:
    
    - Point 1: Explanation
    - Point 2: Explanation
    
    Common usage patterns include:
    1. First pattern
    2. Second pattern
    
    The longDefinition supports Markdown-style formatting that will be rendered
    appropriately in the glossary sidebar.
  `,
  
  // Examples showing this grammar concept in use
  examples: [
    {
      // Example sentence in te reo Māori
      maori: 'Te reo Māori example sentence',
      
      // English translation
      english: 'English translation of the example',
      
      // Explanation of how this example demonstrates the grammar concept
      explanation: 'Explanation of how this example demonstrates the term'
    },
    {
      maori: 'Another te reo Māori example',
      english: 'Translation of the second example',
      explanation: 'How this second example shows a different aspect of the concept'
    }
    // Add more examples as needed
  ],
  
  // Related terms - use term IDs that match the ids of other glossary terms
  relatedTerms: ['related-term-1', 'related-term-2']
};

export default template;