/* eslint-disable import/no-anonymous-default-export */
// Template for a new lesson with flexible elements structure
// To use:
// 1. Copy this file with a new name (e.g., lesson-3.js)
// 2. Fill in the content
// 3. Import and add to lessonsData array in src/data/lessons/index.js

export default {
  // Unique identifier for this lesson - should match filename for consistency
  id: 'lesson-id',
  
  // The title displayed on lesson cards and at the top of the lesson
  title: 'Lesson Title',
  
  // Brief description displayed on the lesson card
  description: 'Short description of what this lesson covers',
  
  // ID of the associated exercise, if any
  exercise: 'exercise-id',
  
  // Flag to indicate if this is validated content or placeholder/draft content
  validated: false,
  
  // Tags for grouping and filtering lessons (e.g., 'beginner', 'intermediate', 'tikanga', 'grammar')
  tags: ['tag1', 'tag2'],
  
  // Optional level indicator (e.g., 1, 2, 3) for progressive learning paths
  level: 1,
  
  // Array of slides that make up this lesson
  content: [
    // First slide example
    {
      // Title shown at the top of each slide
      title: 'First Slide Title',
      
      // Array of elements that can be arranged in any order
      elements: [
        // Text element example
        {
          type: 'text',
          content: 'Main text content for this slide. Terms like verb marker or sentence structure will be automatically linked to the glossary.'
        },
        
        // Explanation element example
        {
          type: 'explanation',
          content: 'Additional detailed explanation if needed'
        },
        
        // Note element example
        {
          type: 'note',
          content: 'Optional note or important information'
        }
      ]
    },
    
    // Slide with examples
    {
      title: 'Slide With Examples',
      elements: [
        // Text introduction element
        {
          type: 'text',
          content: 'Introduction to the examples below.'
        },
        
        // Example element
        {
          type: 'example',
          // The te reo Māori sentence
          sentence: 'Te reo Māori example sentence here.',
          
          // The English translation
          translation: 'English translation of the sentence.',
          
          // Optional note about this example
          note: 'Optional note specific to this example',
          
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
              }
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
              }
              // Add more words as needed
            ]
          }
        },
        
        // Additional example element
        {
          type: 'example',
          sentence: 'Another te reo Māori example.',
          translation: 'Another English translation.',
          breakdown: {
            sentence: [
              {
                text: 'Another te reo Māori example.',
                explanation: 'Explanation of this sentence',
                translation: 'Another English translation.'
              }
            ]
            // Add more breakdown levels as needed
          }
        },
        
        // Can add more explanation after examples
        {
          type: 'explanation',
          content: 'Elements can be arranged in any order, allowing explanations to be placed after examples if needed.'
        }
      ]
    },
    
    // Another slide example showing flexibility
    {
      title: 'Slide With Mixed Element Order',
      elements: [
        // Start with a note
        {
          type: 'note',
          content: 'Notes can appear at the beginning of a slide'
        },
        
        // Text content
        {
          type: 'text',
          content: 'Text elements can be interspersed throughout the slide'
        },
        
        // Example in the middle
        {
          type: 'example',
          sentence: 'Te reo Māori example in the middle of a slide.',
          translation: 'English translation.'
          // Breakdown is optional
        },
        
        // More text after example
        {
          type: 'text',
          content: 'More text can follow examples, creating a natural reading flow.'
        },
        
        // Multiple explanations can be used
        {
          type: 'explanation',
          content: 'Multiple explanation blocks can be used in a single slide'
        },
        
        // Another explanation
        {
          type: 'explanation',
          content: 'This allows for more complex, structured content'
        }
      ]
    }
    
    // Add more slides as needed
  ]
};