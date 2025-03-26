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
      },
      {
        type: 'word-arrangement',
        questionText: 'Arrange the words to form a correct sentence in te reo Māori following VSO order.',
        sourceText: 'Mary is eating the apple.',
        targetLanguage: 'te reo Māori',
        words: ['Kei', 'te', 'kai', 'a', 'Mere', 'i', 'te', 'āporo'],
        correctSentence: 'Kei te kai a Mere i te āporo',
        correctFeedback: 'Ka pai! You\'ve correctly applied the Verb-Subject-Object order in te reo Māori.',
        incorrectFeedback: 'Not quite right. Remember that te reo Māori uses Verb-Subject-Object order, so the verb phrase "Kei te kai" comes first, followed by the subject "a Mere", and then the object "i te āporo".'
      },
      {
        type: 'section-selection',
        questionText: 'Identify the subject in this sentence:',
        sections: ['Kei te', 'mahi', 'a Hemi', 'i te', 'whare', 'nui'],
        correctSectionIndex: 2,
        instructionText: 'Click on the part of the sentence that tells us who is performing the action.',
        note: 'The subject is the person or thing doing the action in the sentence.',
        correctFeedback: 'Tino pai! "a Hemi" is the subject of this sentence. In te reo Māori, the subject typically follows the verb phrase.',
        incorrectFeedback: 'That\'s not right. The subject is "a Hemi" - the person who is performing the action of working.'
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
  },
  {
    id: 'exercise-3',
    title: 'Advanced Sentence Structure Practice',
    questions: [
      {
        type: 'word-arrangement',
        questionText: 'Arrange the words to form a correct sentence in English.',
        sourceText: 'Kei te haere au ki te whare pukapuka.',
        targetLanguage: 'English',
        words: ['I', 'am', 'going', 'to', 'the', 'library'],
        correctSentence: 'I am going to the library',
        correctFeedback: 'Ka pai! That\'s the correct English translation.',
        incorrectFeedback: 'That\'s not quite right. The correct translation is "I am going to the library".',
      },
      {
        type: 'word-arrangement',
        questionText: 'Arrange the words to form a correct sentence in te reo Māori.',
        sourceText: 'She is eating an apple.',
        targetLanguage: 'te reo Māori',
        words: ['Kei', 'te', 'kai', 'ia', 'i', 'te', 'āporo'],
        correctSentence: 'Kei te kai ia i te āporo',
        correctFeedback: 'Tino pai! You\'ve correctly arranged the sentence in te reo Māori.',
        incorrectFeedback: 'That\'s not quite right. The correct arrangement in te reo Māori is "Kei te kai ia i te āporo".',
      },
      {
        type: 'section-selection',
        questionText: 'Identify the verb phrase in this sentence:',
        sections: ['Kei te', 'kōrero', 'te tamaiti', 'ki', 'tōna hoa'],
        correctSectionIndex: 1,
        instructionText: 'Click on the part of the sentence that functions as the verb.',
        note: 'The verb phrase indicates the action being performed.',
        correctFeedback: 'Excellent! "kōrero" (to speak/talk) is indeed the verb in this sentence.',
        incorrectFeedback: 'Not quite. The verb in this sentence is "kōrero", which means "to speak" or "to talk".',
      },
      {
        type: 'section-selection',
        questionText: 'Select the tense marker in this sentence:',
        sections: ['I', 'haere', 'au', 'ki', 'te', 'kura', 'inanahi'],
        correctSectionIndex: 0,
        instructionText: 'Click on the word that indicates when the action occurred.',
        correctFeedback: 'Ka pai! "I" is the past tense marker in this sentence.',
        incorrectFeedback: 'That\'s not correct. The tense marker is "I", which indicates past tense in te reo Māori.',
      }
    ]
  }
];