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