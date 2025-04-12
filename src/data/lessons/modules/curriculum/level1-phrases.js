/* eslint-disable import/no-anonymous-default-export */
// Lesson: Phrases
export default {
  id: 'level1-phrases',
  title: 'Phrases',
  description: 'This lessons introduces an essential building block of te reo Māori, the phrase.',
  exercise: null,
  validated: false,
  tags: [
    'beginner',
    'grammar'
  ],
  level: 1,
  content: [
    {
      title: 'First Slide Title',
      elements: [
        {
          type: 'text',
          content: 'Main text content for this slide. Terms like verb marker or sentence structure will be automatically linked to the glossary.'
        },
        {
          type: 'explanation',
          content: 'Additional detailed explanation if needed'
        },
        {
          type: 'note',
          content: 'Optional note or important information'
        }
      ]
    },
    {
      title: 'Slide With Examples',
      elements: [
        {
          type: 'text',
          content: 'Introduction to the examples below.'
        },
        {
          type: 'example',
          sentence: 'Te reo Māori example sentence here.',
          translation: 'English translation of the sentence.',
          breakdown: {
            sentence: [
              {
                text: 'Full sentence',
                explanation: 'Explanation of the sentence structure',
                translation: 'Translation of the full sentence'
              }
            ],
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
            phrase: [
              {
                text: 'First phrase',
                explanation: 'Explanation of the first phrase',
                translation: 'Translation of the first phrase',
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
                structure: {
                  nucleus: 'Nucleus text only'
                }
              }
            ],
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
            ]
          }
        }
      ]
    },
    {
      title: 'Another Slide',
      elements: [
        {
          type: 'text',
          content: 'Content for another slide...'
        }
      ]
    }
  ]
};