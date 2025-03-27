// Level 1: Greetings and Farewells - PLACEHOLDER
export default {
  id: 'level1-greetings',
  title: 'Greetings and Farewells in Te Reo Māori',
  description: 'Learn basic greetings and farewells as functional phrases in te reo Māori, with focus on correct pronunciation and usage.',
  level: 1,
  tags: ['level 1', 'greetings', 'phrases', 'foundations'],
  validated: false,
  exercise: 'exercise-level1-greetings',
  content: [
    {
      title: 'Common Greetings',
      text: `## Basic Greetings in Te Reo Māori

This lesson will cover common greetings in te reo Māori, including their cultural context and usage.`,
      examples: [
        {
          sentence: 'Kia ora',
          translation: 'Hello / Greetings / Thank you',
          breakdown: {
            word: [
              { text: 'Kia', explanation: 'Verbal particle', translation: '' },
              { text: 'ora', explanation: 'To be well/alive', translation: 'well/alive' }
            ]
          }
        }
      ]
    },
    {
      title: 'Greetings in Context',
      text: `## Using Greetings Appropriately

This section will explain when and how to use different greetings depending on context and audience.`,
      examples: [
        {
          sentence: 'Tēnā koe',
          translation: 'Greetings to you (singular)',
          breakdown: {
            word: [
              { text: 'Tēnā', explanation: 'That (greeting)', translation: 'that' },
              { text: 'koe', explanation: 'You (singular)', translation: 'you' }
            ]
          }
        }
      ]
    },
    {
      title: 'Common Farewells',
      text: `## Saying Goodbye in Te Reo Māori

This section covers common farewells and their appropriate usage.`,
      examples: [
        {
          sentence: 'Haere rā',
          translation: 'Goodbye (to someone who is leaving)',
          breakdown: {
            word: [
              { text: 'Haere', explanation: 'To go', translation: 'go' },
              { text: 'rā', explanation: 'Particle indicating direction', translation: 'away' }
            ]
          }
        }
      ]
    }
  ]
};