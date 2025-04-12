/* eslint-disable import/no-anonymous-default-export */
// Lesson: Basic Sentence Structure in Te Reo Māori
export default {
  id: 'lesson-2',
  title: 'Basic Sentence Structure in Te Reo Māori',
  description: 'Learn about the fundamental VSO word order and how it differs from English.',
  exercise: 'exercise-2',
  tags: [
    'grammar',
    'verb-forms',
    'beginner'
  ],
  level: 1,
  content: [
    {
      title: 'Word Order in Te Reo Māori',
      elements: [
        {
          type: 'text',
          content: 'Te reo Māori sentences typically follow a different pattern than English. The basic word order is Verb-Subject-Object (VSO), compared to English which uses Subject-Verb-Object (SVO).'
        },
        {
          type: 'example',
          sentence: 'Kei te kai a Mere i te āporo.',
          translation: 'Mary is eating the apple.',
          breakdown: {
            sentence: [
              {
                text: 'Kei te kai a Mere i te āporo.',
                explanation: 'This is a complete verbal sentence following the VSO pattern: verb phrase (kei te kai) + subject (a Mere) + object (i te āporo).',
                translation: 'Mary is eating the apple.'
              }
            ],
            clause: [
              {
                text: 'Kei te kai a Mere',
                explanation: 'This is the main clause stating who is performing the action.',
                translation: 'Mary is eating'
              },
              {
                text: 'i te āporo',
                explanation: 'This is the object clause showing what is being eaten.',
                translation: 'the apple'
              }
            ],
            phrase: [
              {
                text: 'Kei te kai',
                explanation: 'This is a verb phrase with the present continuous marker and verb.',
                translation: 'is eating'
              },
              {
                text: 'a Mere',
                explanation: 'This is a noun phrase with the personal article and name.',
                translation: 'Mary'
              },
              {
                text: 'i te āporo',
                explanation: 'This is a prepositional phrase with the direct object marker, article, and noun.',
                translation: 'the apple'
              }
            ],
            word: [
              {
                text: 'Kei te',
                explanation: 'Present continuous verbal particle.',
                translation: 'is [verb]ing'
              },
              {
                text: 'kai',
                explanation: 'Verb meaning "to eat".',
                translation: 'eat'
              },
              {
                text: 'a',
                explanation: 'Personal article used before proper nouns.',
                translation: '[personal marker]'
              },
              {
                text: 'Mere',
                explanation: "A person's name.",
                translation: 'Mary'
              },
              {
                text: 'i',
                explanation: 'Direct object marker indicating what is receiving the action.',
                translation: '[object marker]'
              },
              {
                text: 'te',
                explanation: 'Definite article ("the").',
                translation: 'the'
              },
              {
                text: 'āporo',
                explanation: 'Noun meaning "apple".',
                translation: 'apple'
              }
            ]
          }
        }
      ]
    },
    {
      title: 'The Components of a Basic Sentence',
      elements: [
        {
          type: 'text',
          content: "Every basic verbal sentence in te reo Māori has these components: 1) Verb phrase (what's happening), 2) Subject (who/what is doing it), and 3) Object (who/what is affected by the action)."
        },
        {
          type: 'example',
          sentence: 'Kei te kōrero a Hemi ki a Wiremu.',
          translation: 'James is talking to William.',
          breakdown: {
            sentence: [
              {
                text: 'Kei te kōrero a Hemi ki a Wiremu.',
                explanation: 'This follows the pattern: verb phrase + subject + indirect object.',
                translation: 'James is talking to William.'
              }
            ],
            clause: [
              {
                text: 'Kei te kōrero a Hemi',
                explanation: 'The main clause stating who is speaking.',
                translation: 'James is talking'
              },
              {
                text: 'ki a Wiremu',
                explanation: 'The directional clause showing who James is talking to.',
                translation: 'to William'
              }
            ],
            phrase: [
              {
                text: 'Kei te kōrero',
                explanation: 'Verb phrase with present continuous marker.',
                translation: 'is talking'
              },
              {
                text: 'a Hemi',
                explanation: 'Noun phrase identifying the subject.',
                translation: 'James'
              },
              {
                text: 'ki a Wiremu',
                explanation: 'Prepositional phrase with directional preposition.',
                translation: 'to William'
              }
            ],
            word: [
              {
                text: 'Kei te',
                explanation: 'Present continuous verbal particle.',
                translation: 'is [verb]ing'
              },
              {
                text: 'kōrero',
                explanation: 'Verb meaning "to speak/talk".',
                translation: 'talk/speak'
              },
              {
                text: 'a',
                explanation: 'Personal article for proper nouns.',
                translation: '[personal marker]'
              },
              {
                text: 'Hemi',
                explanation: "A person's name.",
                translation: 'James'
              },
              {
                text: 'ki',
                explanation: 'Directional preposition.',
                translation: 'to'
              },
              {
                text: 'a',
                explanation: 'Personal article for proper nouns.',
                translation: '[personal marker]'
              },
              {
                text: 'Wiremu',
                explanation: "A person's name.",
                translation: 'William'
              }
            ]
          }
        }
      ]
    },
    {
      title: 'Practice Recognition',
      elements: [
        {
          type: 'text',
          content: 'Can you identify the verb, subject, and object in these sentences?'
        },
        {
          type: 'example',
          sentence: 'Kei te pānui a Rangi i te pukapuka.',
          translation: 'Rangi is reading the book.',
          breakdown: {
            sentence: [
              {
                text: 'Kei te pānui a Rangi i te pukapuka.',
                explanation: 'This follows the VSO pattern: verb (kei te pānui) + subject (a Rangi) + object (i te pukapuka).',
                translation: 'Rangi is reading the book.'
              }
            ],
            clause: [
              {
                text: 'Kei te pānui a Rangi',
                explanation: 'Main clause stating who is reading.',
                translation: 'Rangi is reading'
              },
              {
                text: 'i te pukapuka',
                explanation: 'Object clause stating what is being read.',
                translation: 'the book'
              }
            ],
            phrase: [
              {
                text: 'Kei te pānui',
                explanation: 'Verb phrase - what is happening.',
                translation: 'is reading'
              },
              {
                text: 'a Rangi',
                explanation: 'Noun phrase - who is doing it.',
                translation: 'Rangi'
              },
              {
                text: 'i te pukapuka',
                explanation: 'Prepositional phrase - what is being affected.',
                translation: 'the book'
              }
            ],
            word: [
              {
                text: 'Kei te',
                explanation: 'Present continuous verbal particle.',
                translation: 'is [verb]ing'
              },
              {
                text: 'pānui',
                explanation: 'Verb meaning "to read".',
                translation: 'read'
              },
              {
                text: 'a',
                explanation: 'Personal article.',
                translation: '[personal marker]'
              },
              {
                text: 'Rangi',
                explanation: "A person's name.",
                translation: 'Rangi'
              },
              {
                text: 'i',
                explanation: 'Direct object marker.',
                translation: '[object marker]'
              },
              {
                text: 'te',
                explanation: 'Definite article.',
                translation: 'the'
              },
              {
                text: 'pukapuka',
                explanation: 'Noun meaning "book".',
                translation: 'book'
              }
            ]
          }
        }
      ]
    }
  ]
};