/* eslint-disable import/no-anonymous-default-export */
// Example lesson using the new flexible element format
export default {
  id: 'lesson-new-format',
  title: 'Flexible Content Example',
  description: 'This lesson demonstrates the new flexible content structure.',
  exercise: null, // No exercise for this example
  tags: ['example', 'structure'],
  level: 1,
  content: [
    {
      title: 'Introduction to Flexible Content',
      elements: [
        {
          type: 'text',
          content: `## Welcome to the new format

This lesson demonstrates how slides can now contain different types of elements arranged in any order. This provides more flexibility for content creators.`
        },
        {
          type: 'note',
          content: 'This note appears in the middle of the slide instead of at the end!'
        },
        {
          type: 'text',
          content: 'Elements can be arranged in any order, allowing for greater flexibility in lesson design.'
        }
      ]
    },
    {
      title: 'Mixed Element Example',
      elements: [
        {
          type: 'explanation',
          content: 'This is an explanation that comes *before* the example, which wasn\'t possible with the old structure.'
        },
        {
          type: 'example',
          sentence: 'Kei te kai a Mere i te āporo.',
          translation: 'Mary is eating the apple.',
          breakdown: {
            // Simplified breakdown for example purposes
            sentence: [
              {
                text: 'Kei te kai a Mere i te āporo.',
                explanation: 'This is a complete verbal sentence in the present continuous tense.',
                translation: 'Mary is eating the apple.'
              }
            ],
            word: [
              {
                text: 'Kei te',
                explanation: 'Present tense marker indicating an action happening now.',
                translation: 'is'
              },
              {
                text: 'kai',
                explanation: 'The verb "to eat".',
                translation: 'eating'
              },
              {
                text: 'a',
                explanation: 'Personal article used before proper nouns.',
                translation: 'personal article'
              },
              {
                text: 'Mere',
                explanation: 'The name "Mary".',
                translation: 'Mary'
              },
              {
                text: 'i',
                explanation: 'Object marker indicating what is being acted upon.',
                translation: 'object marker'
              },
              {
                text: 'te',
                explanation: 'The definite article "the".',
                translation: 'the'
              },
              {
                text: 'āporo',
                explanation: 'The noun "apple".',
                translation: 'apple'
              }
            ]
          }
        },
        {
          type: 'text',
          content: 'Additional text can come after the example, creating a more natural reading flow.'
        },
        {
          type: 'note',
          content: 'Multiple notes can be placed throughout the slide as needed.'
        }
      ]
    },
    {
      title: 'Multiple Examples in Order',
      elements: [
        {
          type: 'text',
          content: '## Multiple Examples\n\nWith the new structure, we can place multiple examples one after another if needed:'
        },
        {
          type: 'example',
          sentence: 'Kei te haere au ki te kura.',
          translation: 'I am going to school.',
          breakdown: {
            sentence: [
              {
                text: 'Kei te haere au ki te kura.',
                explanation: 'A verbal sentence showing movement to a location.',
                translation: 'I am going to school.'
              }
            ]
          }
        },
        {
          type: 'example',
          sentence: 'Kei te kōrero rātou.',
          translation: 'They are talking.',
          breakdown: {
            sentence: [
              {
                text: 'Kei te kōrero rātou.',
                explanation: 'A simple verbal sentence with a pronoun subject.',
                translation: 'They are talking.'
              }
            ]
          }
        },
        {
          type: 'explanation',
          content: 'Notice how we can place explanations after examples as well, providing more context where needed.'
        }
      ]
    },
    {
      title: 'Conclusion',
      elements: [
        {
          type: 'text',
          content: '## Benefits of the New Structure\n\n- More flexibility in content arrangement\n- Better teaching flow\n- Easier to add new element types in the future\n- Maintainable and extensible code structure'
        },
        {
          type: 'note',
          content: 'This is just the beginning - we can add more element types as needed!'
        }
      ]
    }
  ]
};