/**
 * Lesson Streams
 * 
 * This file defines the lesson streams that group lessons into logical progression paths.
 * Each stream has its own set of lessons and a wrap-up content.
 */

/**
 * Lesson stream structure
 * @typedef {Object} LessonStream
 * @property {string} id - Unique identifier for the stream
 * @property {string} title - Display title of the stream
 * @property {string} description - Short description of the stream's content
 * @property {number} level - Level indicator (1=beginner, 2=intermediate, etc.)
 * @property {string[]} lessons - Array of lesson IDs included in this stream
 * @property {Object} wrapUpContent - Content for the stream's wrap-up page
 * @property {string} wrapUpContent.title - Title of the wrap-up page
 * @property {string} wrapUpContent.summary - Summary text of what was learned
 * @property {string[]} wrapUpContent.keyPoints - Key points or concepts from the stream
 * @property {string} wrapUpContent.nextSteps - Guidance on what to do next
 */

export const lessonStreams = [
  {
    id: 'level-1-foundations',
    title: 'Level 1: Foundations - Introducing the Phrase',
    description: 'Foundational concepts including basic phrases, pronunciation, and simple sentence structures using ko and he.',
    level: 1,
    lessons: ['level1-greetings', 'level1-introductions', 'level1-origin', 'level1-vowels', 'level1-consonants', 'level1-ko-sentences', 'level1-he-sentences'],
    wrapUpContent: {
      title: 'Level 1: Foundations Complete!',
      summary: 'You have completed the foundational level of te reo Māori grammar focusing on basic phrases and simple sentence structures.',
      keyPoints: [
        'Basic greetings and introductions',
        'Correct pronunciation of vowels and consonants',
        'Simple sentence structures with ko and he',
        'Phrase-based approach to language learning',
        'Cultural context for basic interactions'
      ],
      nextSteps: 'Continue to Level 2 to expand your understanding of phrase structures.'
    }
  },
  {
    id: 'level-2-expanding',
    title: 'Level 2: Expanding Phrase Structures',
    description: 'Build on foundational knowledge with possessive phrases, locative phrases, and basic verbal sentences.',
    level: 2,
    lessons: ['level2-possessives', 'level2-locatives', 'level2-digraphs', 'level2-macrons', 'level2-present-tense', 'level2-past-tense', 'level2-future-tense', 'level2-possessive-pronouns'],
    wrapUpContent: {
      title: 'Level 2: Expanding Phrase Structures Complete!',
      summary: 'You have expanded your knowledge of te reo Māori phrase structures and basic verbal sentences.',
      keyPoints: [
        'Simple possessive phrases',
        'Basic locative phrases',
        'Pronunciation of digraphs and macrons',
        'Verb phrases with tense markers',
        'Basic singular possessive pronouns'
      ],
      nextSteps: 'Move on to Level 3-4 to learn intermediate grammatical structures.'
    }
  },
  {
    id: 'level-3-4-part1',
    title: 'Level 3-4: Intermediate Structures (Part 1)',
    description: 'Intermediate grammatical concepts focusing on A and O possessives and transitive verbs.',
    level: 3,
    lessons: ['level3-a-category', 'level3-o-category', 'level3-transitive-verbs', 'level3-verbal-particles1'],
    wrapUpContent: {
      title: 'Level 3-4: Intermediate Structures (Part 1) Complete!',
      summary: 'You have completed the first part of intermediate level te reo Māori grammar.',
      keyPoints: [
        'A and O categories of possession',
        'Transitive verbs and structure',
        'Additional verbal particles',
        'Intermediate grammar concepts'
      ],
      nextSteps: 'Continue to Level 3-4 Part 2 for more intermediate structures.'
    }
  },
  {
    id: 'level-3-4-part2',
    title: 'Level 3-4: Intermediate Structures (Part 2)',
    description: 'Continuing intermediate concepts with experience/stative verbs and object markers.',
    level: 4,
    lessons: ['level4-experience-verbs', 'level4-stative-verbs', 'level4-verbal-particles2', 'level4-object-marker'],
    wrapUpContent: {
      title: 'Level 3-4: Intermediate Structures (Part 2) Complete!',
      summary: 'You now understand different verb types and more complex verbal structures.',
      keyPoints: [
        'Experience and stative verbs',
        'Advanced verbal particles',
        'Using the object marker i',
        'More complex sentence construction'
      ],
      nextSteps: 'Progress to Level 5-6 for more advanced grammatical concepts.'
    }
  },
  {
    id: 'level-5-6-part1',
    title: 'Level 5-6: Complex Structures (Part 1)',
    description: 'Complex grammatical structures focusing on relative clauses and expressing opinions.',
    level: 5,
    lessons: ['level5-relative-clauses1', 'level5-relative-clauses2', 'level5-opinions'],
    wrapUpContent: {
      title: 'Level 5-6: Complex Structures (Part 1) Complete!',
      summary: 'You now have a solid understanding of relative clauses and expressing opinions.',
      keyPoints: [
        'Forming and using relative clauses',
        'Different types of relative clauses',
        'Expressing and justifying opinions',
        'More complex sentence structures'
      ],
      nextSteps: 'Continue to Level 5-6 Part 2 for additional complex structures.'
    }
  },
  {
    id: 'level-5-6-part2',
    title: 'Level 5-6: Complex Structures (Part 2)',
    description: 'Advanced complex structures for giving reasons and discussing future plans.',
    level: 6,
    lessons: ['level6-complex-sentences', 'level6-giving-reasons', 'level6-future-plans'],
    wrapUpContent: {
      title: 'Level 5-6: Complex Structures (Part 2) Complete!',
      summary: 'You can now construct sophisticated sentences, give reasons, and discuss future plans.',
      keyPoints: [
        'Complex sentence structures',
        'Giving reasons and explanations',
        'Discussing future plans',
        'Combining multiple grammatical concepts'
      ],
      nextSteps: 'Move on to Level 7-8 for advanced grammar concepts.'
    }
  },
  {
    id: 'level-7-8-part1',
    title: 'Level 7-8: Advanced Grammar (Part 1)',
    description: 'Advanced grammatical concepts focusing on abstract topics and complex sentence structures.',
    level: 7,
    lessons: ['level7-abstract-topics', 'level7-complex-structures', 'level7-advanced-constructions'],
    wrapUpContent: {
      title: 'Level 7-8: Advanced Grammar (Part 1) Complete!',
      summary: 'You can now discuss abstract topics and use sophisticated sentence structures.',
      keyPoints: [
        'Discussing abstract concepts',
        'Advanced sentence patterns',
        'Sophisticated constructions',
        'Higher-level language functions'
      ],
      nextSteps: 'Continue to Level 7-8 Part 2 for formal writing and argumentation.'
    }
  },
  {
    id: 'level-7-8-part2',
    title: 'Level 7-8: Advanced Grammar (Part 2)',
    description: 'Mastering advanced grammar for formal writing and presenting arguments.',
    level: 8,
    lessons: ['level8-formal-writing', 'level8-presenting-arguments', 'level8-advanced-concepts'],
    wrapUpContent: {
      title: 'Level 7-8: Advanced Grammar (Part 2) Complete!',
      summary: 'You now have a comprehensive understanding of advanced te reo Māori grammar.',
      keyPoints: [
        'Formal writing techniques',
        'Presenting arguments',
        'Advanced grammatical concepts',
        'Academic language use'
      ],
      nextSteps: 'Continue practicing te reo Māori in increasingly complex contexts.'
    }
  },
  
  {
    id: 'beginner',
    title: 'Beginner Level',
    description: 'Fundamental concepts for beginners, covering basic sentence structure and common patterns.',
    level: 1,
    lessons: ['intro-1', 'intro-2', 'lesson-1', 'lesson-2', 'lesson-3'],
    wrapUpContent: {
      title: 'Beginner Level Complete!',
      summary: 'You\'ve mastered the fundamentals of te reo Māori grammar! These lessons have introduced you to the basic building blocks of the language, including sentence patterns that differ from English.',
      keyPoints: [
        'Verb-Subject-Object (VSO) pattern in te reo Māori',
        'Basic sentence components and their roles',
        'Present tense markers and their usage',
        'Simple noun and verb phrases',
        'Basic prepositional phrases'
      ],
      nextSteps: 'Move on to the Intermediate level to learn more complex sentence structures, tenses, and expand your grammatical toolkit.'
    }
  },
  {
    id: 'intermediate',
    title: 'Intermediate Level',
    description: 'Building on the basics with more complex structures and tenses.',
    level: 2,
    lessons: ['lesson-4', 'lesson-5', 'lesson-6', 'lesson-7'],
    wrapUpContent: {
      title: 'Intermediate Level Complete!',
      summary: 'Congratulations on completing the intermediate level! You\'ve now expanded your understanding of te reo Māori grammar with more sophisticated structures and concepts.',
      keyPoints: [
        'Past and future tense structures',
        'Complex sentence patterns',
        'Various types of phrases and their functions',
        'More advanced modifiers and their placement'
      ],
      nextSteps: 'Continue to the Advanced level to master complex grammatical structures, nuanced expressions, and specialized language patterns.'
    }
  },
  {
    id: 'advanced',
    title: 'Advanced Level',
    description: 'Advanced grammatical concepts, complex sentence structures, and nuanced expressions.',
    level: 3,
    lessons: ['lesson-8', 'lesson-9', 'lesson-10', 'lesson-11', 'lesson-12'],
    wrapUpContent: {
      title: 'Advanced Level Complete!',
      summary: 'Exceptional work completing the advanced level! You now have a sophisticated understanding of te reo Māori grammar that will serve as a strong foundation for fluency.',
      keyPoints: [
        'Complex sentence structures and nested clauses',
        'Nuanced tense and aspect markers',
        'Special linguistic constructions',
        'Advanced modifier patterns',
        'Formal language structures'
      ],
      nextSteps: 'Apply your knowledge in conversation practice and continue exploring specialized topics in te reo Māori.'
    }
  },
  {
    id: 'specialized',
    title: 'Specialized Topics',
    description: 'Specialized grammatical topics and extended concepts for fluent speakers.',
    level: 4,
    lessons: ['lessonTest'],
    wrapUpContent: {
      title: 'Specialized Topics Complete!',
      summary: 'You\'ve now covered specialized topics in te reo Māori grammar that go beyond the fundamentals and into the nuances of the language.',
      keyPoints: [
        'Dialectal variations in grammar',
        'Formal and ceremonial language structures',
        'Literary and poetic devices',
        'Historical language patterns'
      ],
      nextSteps: 'Continue your language journey with immersive practice, conversation groups, and additional resources for mastery.'
    }
  }
];

/**
 * Find a stream by its ID
 * @param {string} streamId - ID of the stream to find
 * @returns {LessonStream|null} The stream object or null if not found
 */
export const findStreamById = (streamId) => {
  return lessonStreams.find(stream => stream.id === streamId) || null;
};

/**
 * Find the stream that contains a specific lesson
 * @param {string} lessonId - ID of the lesson to find
 * @returns {LessonStream|null} The stream containing the lesson or null if not found
 */
export const findStreamByLessonId = (lessonId) => {
  return lessonStreams.find(stream => stream.lessons.includes(lessonId)) || null;
};

/**
 * Find the next stream after the specified stream
 * @param {string} currentStreamId - ID of the current stream
 * @returns {LessonStream|null} The next stream or null if there is none
 */
export const findNextStream = (currentStreamId) => {
  const currentIndex = lessonStreams.findIndex(stream => stream.id === currentStreamId);
  if (currentIndex === -1 || currentIndex === lessonStreams.length - 1) return null;
  
  return lessonStreams[currentIndex + 1];
};

/**
 * Get all available streams
 * @returns {LessonStream[]} Array of all stream objects
 */
export const getAllStreams = () => {
  return [...lessonStreams];
};

/**
 * Calculate the completion percentage for a stream
 * @param {string} streamId - ID of the stream
 * @param {string[]} completedLessons - Array of completed lesson IDs
 * @returns {number} Percentage of completion (0-100)
 */
export const calculateStreamCompletion = (streamId, completedLessons) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return 0;
  
  const completedInStream = stream.lessons.filter(lessonId => 
    completedLessons.includes(lessonId)
  ).length;
  
  return Math.round((completedInStream / stream.lessons.length) * 100);
};

/**
 * Check if a stream is fully completed
 * @param {string} streamId - ID of the stream
 * @param {string[]} completedLessons - Array of completed lesson IDs
 * @returns {boolean} True if all lessons in the stream are completed
 */
export const isStreamCompleted = (streamId, completedLessons) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return false;
  
  return stream.lessons.every(lessonId => completedLessons.includes(lessonId));
};