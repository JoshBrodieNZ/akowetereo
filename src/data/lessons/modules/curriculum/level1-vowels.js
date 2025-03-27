// Level 1: Vowels and Pronunciation - PLACEHOLDER
export default {
  id: 'level1-vowels',
  title: 'Te Reo Māori Vowels',
  description: 'Learn the five vowels of te reo Māori and their correct pronunciation, with focus on both short and long vowel sounds.',
  level: 1,
  tags: ['level 1', 'pronunciation', 'vowels', 'foundations'],
  validated: false,
  exercise: 'exercise-level1-vowels',
  content: [
    {
      title: 'The Five Vowels',
      text: `## The Five Vowels of Te Reo Māori

This section will introduce the five vowels of te reo Māori and their pronunciation.`,
      examples: [
        {
          sentence: 'Aroha',
          translation: 'Love, compassion',
          breakdown: {
            word: [
              { text: 'Aroha', explanation: 'Example of a word with multiple vowels', translation: 'love' }
            ]
          }
        }
      ]
    },
    {
      title: 'Vowel Combinations',
      text: `## Vowel Combinations and Diphthongs

This section will explain how vowels appear together and blend in te reo Māori.`,
      examples: [
        {
          sentence: 'Kia ora',
          translation: 'Hello, be well',
          breakdown: {
            word: [
              { text: 'Kia', explanation: 'Contains vowel combination', translation: '' },
              { text: 'ora', explanation: 'To be well', translation: 'well' }
            ]
          }
        }
      ]
    }
  ]
};