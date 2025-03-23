// Sample exercise data
export const exercisesData = [
  {
    id: 'exercise-1',
    title: 'Basic Sentence Structure Practice',
    questions: [
      {
        type: 'multiple-choice',
        questionText: 'Which of the following is a correct verbal sentence in te reo Māori?',
        options: [
          'Au kei te haere ki te kura.',
          'Kei te haere au ki te kura.',
          'Haere kei te au ki te kura.',
          'Ki te kura au kei te haere.'
        ],
        correctAnswer: 'Kei te haere au ki te kura.',
        correctFeedback: 'Ka pai! That\'s correct. In verbal sentences, the verb marker and verb typically come before the subject.',
        incorrectFeedback: 'Not quite right. In te reo Māori verbal sentences, the verb marker and verb typically come before the subject.',
        explanation: 'The correct structure is: [Verb Marker] + [Verb] + [Subject] + [Object/Location]. In this case "Kei te haere (verb marker + verb) au (subject) ki te kura (location)".'
      },
      {
        type: 'multiple-choice',
        questionText: 'What does the sentence "He kaiako ia" mean?',
        options: [
          'She is happy.',
          'He is a teacher.',
          'They are learning.',
          'It is cold.'
        ],
        correctAnswer: 'He is a teacher.',
        correctFeedback: 'Excellent! "He kaiako ia" is a nominal sentence that means "He/She is a teacher".',
        incorrectFeedback: 'That\'s not correct. "He kaiako ia" is a nominal sentence.'
      },
      {
        type: 'matching',
        questionText: 'Match each te reo Māori sentence part with its function:',
        pairs: [
          { left: 'Kei te', right: 'Present continuous marker' },
          { left: 'au', right: 'First person pronoun (I/me)' },
          { left: 'i te', right: 'Object marker + article' },
          { left: 'reo Māori', right: 'The Māori language' },
          { left: 'He', right: 'Indefinite article (a/an)' }
        ],
        correctFeedback: 'Ka pai! You\'ve correctly matched all the sentence parts with their functions.',
        incorrectFeedback: 'Some matches are incorrect. Review the sentence parts and their functions.'
      }
    ]
  },
  {
    id: 'exercise-2',
    title: 'Verb Markers Practice',
    questions: [
      {
        type: 'multiple-choice',
        questionText: 'What tense does "Kei te" indicate in te reo Māori?',
        options: [
          'Past tense',
          'Future tense',
          'Present continuous tense',
          'Perfect tense'
        ],
        correctAnswer: 'Present continuous tense',
        correctFeedback: 'Tino pai! "Kei te" indicates present continuous tense - actions happening right now.',
        incorrectFeedback: 'That\'s not correct. "Kei te" indicates actions happening in the present (right now).'
      },
      {
        type: 'matching',
        questionText: 'Match each verb marker with its correct meaning:',
        pairs: [
          { left: 'Kei te', right: 'Present continuous (is/am/are doing)' },
          { left: 'I', right: 'Past tense (did/was/were)' },
          { left: 'Ka', right: 'Future or narrative present (will/does)' },
          { left: 'Kua', right: 'Perfect tense (has/have done)' }
        ],
        correctFeedback: 'Excellent work! You understand the different verb markers and their meanings.',
        incorrectFeedback: 'Some matches are incorrect. Review the verb markers and their meanings.'
      }
    ]
  }
];