// Template for a new lesson
// To use:
// 1. Copy this file with a new name (e.g., lesson-3.js)
// 2. Fill in the content
// 3. Import and add to lessonsData array in src/data/lessons/index.js

export default {
  // Unique identifier for this lesson - should match filename for consistency
  id: 'level1-phrases',
  
  // The title displayed on lesson cards and at the top of the lesson
  title: 'Phrases',
  
  // Brief description displayed on the lesson card
  description: 'This lessons introduces an essential building block of te reo Māori, the phrase.',
  
  // ID of the associated exercise, if any
  exercise: null,
  
  // Flag to indicate if this is validated content or placeholder/draft content
  validated: false,
  
  // Tags for grouping and filtering lessons (e.g., 'beginner', 'intermediate', 'tikanga', 'grammar')
  tags: ['beginner', 'grammar'],
  
  // Optional level indicator (e.g., 1, 2, 3) for progressive learning paths
  level: 1,
  
  // Array of slides that make up this lesson
  content: [
    // First slide
    {
      // Title shown at the top of each slide
      title: 'First Slide Title',
      
      // Main text content - can include glossary terms that will be linked automatically
      text: 'Main text content for this slide. Terms like verb marker or sentence structure will be automatically linked to the glossary.',
      
      // Optional additional explanatory text
      explanation: 'Additional detailed explanation if needed',
      
      // Optional note to highlight important information
      note: 'Optional note or important information'
    },
    
    // Slide with examples
    {
      title: 'Slide With Examples',
      text: 'Introduction to the examples below.',
      examples: [
        {
          // The te reo Māori sentence
          sentence: 'Te reo Māori example sentence here.',
          
          // The English translation
          translation: 'English translation of the sentence.',
          
          // The breakdown of the sentence at different levels
          breakdown: {
            // Sentence level breakdown
            sentence: [
              {
                text: 'Full sentence',
                explanation: 'Explanation of the sentence structure',
                translation: 'Translation of the full sentence'
              }
            ],
            
            // Clause level breakdown
            clause: [
              {
                text: 'First clause',
                explanation: 'Explanation of the first clause',
                translation: 'Translation of the first clause'
              },
              {
                text: 'Second clause',
                explanation: 'Explanation of the second clause',
                translation: 'Translation of the second clause'
              }
            ],
            
            // Phrase level breakdown
            phrase: [
              {
                text: 'First phrase',
                explanation: 'Explanation of the first phrase',
                translation: 'Translation of the first phrase',
                // Optional phrase structure components
                structure: {
                  preposed: 'Preposed periphery text (optional)',
                  nucleus: 'Nucleus text (required)',
                  postposed: 'Postposed periphery text (optional)'
                }
              },
              {
                text: 'Second phrase',
                explanation: 'Explanation of the second phrase',
                translation: 'Translation of the second phrase',
                // Example without preposed or postposed periphery
                structure: {
                  nucleus: 'Nucleus text only'
                }
              },
              // Add more phrases as needed
            ],
            
            // Word level breakdown
            word: [
              {
                text: 'First',
                explanation: 'Explanation of the first word',
                translation: 'Translation of the first word'
              },
              {
                text: 'word',
                explanation: 'Explanation of the second word',
                translation: 'Translation of the second word'
              },
              // Add more words as needed
            ]
          }
        }
        // Add more examples as needed
      ]
    },
    
    // Add more slides as needed
    {
      title: 'Another Slide',
      text: 'Content for another slide...'
    }
  ]
};