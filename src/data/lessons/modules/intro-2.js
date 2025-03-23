// Template for a new lesson
// To use:
// 1. Copy this file with a new name (e.g., lesson-3.js)
// 2. Fill in the content
// 3. Import and add to lessonsData array in src/data/lessons/index.js

export default {
    // Unique identifier for this lesson - should match filename for consistency
    id: 'intro-2',
    
    // The title displayed on lesson cards and at the top of the lesson
    title: 'Introducing Yourself',
    
    // Brief description displayed on the lesson card
    description: 'A quick intro to some simple greetings and phrases',
    
    // ID of the associated exercise, if any
    exercise: null,
    
    // Array of slides that make up this lesson
    content: [
      // First slide
      {
        // Title shown at the top of each slide
        title: 'Greetings - Kia Ora!',
        
        // Main text content - can include glossary terms that will be linked automatically
        text: `We'll start one of the best known Māori greetings, commonly heard in Aotearoa. Don't worry too much at this stage about what each individual word means, just take the opportunity to get familiar with reading te reo Māori and saying it aloud to yourself.

For the final example, we've enabled the Sentence Analyser to introduce this feature to you. This feature lets you analyse the sentence at different levels of detail. To start with, we'll just look at the difference between the whole sentence and the two sub-parts (called [[phrases|kianga]]) that make it up.`,
        examples: [
            {
              sentence: 'Kia ora!',
              translation: 'Hello! Cheers!',
            },
            {
                sentence: 'Kia ora e hoa mā.',
                translation: 'Hello, friends.',
            },
            {
                sentence: 'Kia ora koutou.',
                translation: 'Hello to you all.',
                breakdown: {                
                    // Phrase level breakdown
                    phrase: [
                      {
                        text: 'Kia ora',
                        explanation: 'An informal greeting',
                        translation: 'Hello'
                      },
                      {
                        text: 'koutou',
                        explanation: 'the [[tūkapi|tukapi]] takitini (second person plural pronoun) used when there are 3 or more people being referred to',
                        translation: 'you (3 or more)'
                      },
                      // Add more phrases as needed
                    ]
                  }
            }
        ],
        note: `While 'kia ora' is used to say hello, its literal translation is closer to "be well".`
      },
      {
        // Title shown at the top of each slide
        title: 'Greetings',
        
        // Main text content - can include glossary terms that will be linked automatically
        text: `We'll start with a phrase commonly heard in Aotearoa, probably one of the best known Māori phrases.`,
        examples: [
            {
              // The te reo Māori sentence
              sentence: 'Kia ora',
              
              // The English translation
              translation: 'Hello! Cheers!',
            }
        ],
        note: `While 'kia ora' is used to say hello, its literal translation is closer to "be well"`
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
                  translation: 'Translation of the first phrase'
                },
                {
                  text: 'Second phrase',
                  explanation: 'Explanation of the second phrase',
                  translation: 'Translation of the second phrase'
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