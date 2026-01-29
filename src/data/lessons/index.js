// This file dynamically imports all lesson modules and exports them as an array
// It also includes stream-aware functions for navigating lessons within streams

// Import stream-related utilities
import { findStreamByLessonId, findStreamById, findNextStream, getAllStreams, calculateStreamCompletion, isStreamCompleted } from './streams';

// INITIAL EMPTY STATE
// This will be populated by the Context via fetch
export const lessonsData = [];

/**
 * Fetch lessons manifest (metadata only) from the JSON file
 * @returns {Promise<Array>}
 */
export const fetchLessons = async () => {
  try {
    // Fetch the manifest which contains metadata for all lessons but no content
    const response = await fetch('/data/lessons/manifest.json');
    if (!response.ok) {
      // Fallback to full lessons.json if manifest doesn't exist (backward compatibility during migration)
      console.warn('Manifest not found, attempting to load full lessons.json');
      const fallbackResponse = await fetch('/data/lessons.json');
      if (!fallbackResponse.ok) {
        throw new Error(`Failed to load lessons: ${fallbackResponse.status}`);
      }
      return await fallbackResponse.json();
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching lessons:', error);
    return [];
  }
};

/**
 * Fetch full content for a specific lesson
 * @param {string} courseId - The course/stream ID (folder name)
 * @param {string} lessonId - The lesson ID
 * @returns {Promise<Object|null>} - The full lesson object or null
 */
export const fetchLessonContent = async (courseId, lessonId) => {
  try {
    const response = await fetch(`/data/lessons/${courseId}/${lessonId}.json`);
    if (!response.ok) {
      throw new Error(`Failed to load lesson content: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching lesson content for ${lessonId}:`, error);
    return null;
  }
};

/**
 * Find a lesson by ID
 * @param {string} id - The lesson ID to find
 * @returns {Object|undefined} - The lesson object if found, undefined otherwise
 */
export const findLessonById = (id) => {
  return lessonsData.find(lesson => lesson.id === id);
};

// Continue with function definitions

/**
 * Find the next lesson in sequence (linear approach)
 * This is kept for backward compatibility but the stream-aware versions below are preferred
 * @param {string} currentId - The current lesson ID
 * @returns {Object|null} - The next lesson object if found, null otherwise
 */
export const findNextLesson = (currentId) => {
  // Handle null or undefined input
  if (!currentId) {
    console.log('findNextLesson called with null/undefined ID');
    return null;
  }

  console.log(`Finding next lesson after: ${currentId}`);
  console.log('Available lessons:', lessonsData.map(l => l.id));

  const currentIndex = lessonsData.findIndex(lesson => lesson.id === currentId);
  console.log(`Current lesson index: ${currentIndex}`);

  if (currentIndex === -1) {
    console.log(`Lesson with ID ${currentId} not found in lessonsData`);
    return null;
  }

  if (currentIndex === lessonsData.length - 1) {
    console.log('Current lesson is the last one in the sequence');
    return null;
  }

  const nextLesson = lessonsData[currentIndex + 1];
  console.log(`Next lesson found: ${nextLesson?.id || 'null'}`);

  // Verify the next lesson has the required properties
  if (!nextLesson || !nextLesson.id || !nextLesson.title) {
    console.error('Invalid next lesson data:', nextLesson);
    return null;
  }

  return nextLesson;
};

/**
 * Find the next lesson within the same stream
 * @param {string} currentId - The current lesson ID
 * @returns {Object|null} - The next lesson object if found, null otherwise
 */
export const findNextLessonInStream = (currentId) => {
  // Find the stream containing this lesson
  const stream = findStreamByLessonId(currentId);
  if (!stream) return null;

  // Find the position of the current lesson in the stream
  const currentIndex = stream.lessons.indexOf(currentId);
  if (currentIndex === -1 || currentIndex === stream.lessons.length - 1) {
    // This is the last lesson in the stream or not found
    return null;
  }

  // Get the next lesson ID in the stream
  const nextLessonId = stream.lessons[currentIndex + 1];
  return findLessonById(nextLessonId);
};

/**
 * Check if a lesson is the last one in its stream
 * @param {string} lessonId - The lesson ID to check
 * @returns {boolean} - True if it's the last lesson, false otherwise
 */
export const isLastLessonInStream = (lessonId) => {
  const stream = findStreamByLessonId(lessonId);
  if (!stream) return false;

  return stream.lessons[stream.lessons.length - 1] === lessonId;
};

/**
 * Find the first lesson in a stream
 * @param {string} streamId - The stream ID
 * @returns {Object|null} - The first lesson object if found, null otherwise
 */
export const findFirstLessonInStream = (streamId) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return null;

  return findLessonById(stream.lessons[0]);
};

/**
 * Find a lesson by its associated exercise ID
 * @param {string} exerciseId - The exercise ID to look for
 * @returns {Object|null} - The lesson object if found, null otherwise
 */
export const findLessonByExercise = (exerciseId) => {
  // Handle null or undefined input
  if (!exerciseId) return null;

  const lesson = lessonsData.find(lesson => lesson.exercise === exerciseId);
  return lesson || null;
};

/**
 * Get all unique tags from all lessons
 * @returns {string[]} Array of unique tags
 */
export const getAllTags = () => {
  const allTags = new Set();

  lessonsData.forEach(lesson => {
    if (Array.isArray(lesson.tags)) {
      lesson.tags.forEach(tag => allTags.add(tag));
    }
  });

  return Array.from(allTags).sort();
};

/**
 * Get all unique levels from all lessons
 * @returns {number[]} Array of unique levels
 */
export const getAllLevels = () => {
  const allLevels = new Set();

  lessonsData.forEach(lesson => {
    if (typeof lesson.level === 'number') {
      allLevels.add(lesson.level);
    }
  });

  return Array.from(allLevels).sort((a, b) => a - b);
};

/**
 * Find related lessons based on shared tags
 * @param {string} currentLessonId - The current lesson ID
 * @param {number} limit - Maximum number of related lessons to return
 * @returns {object[]} Array of related lessons
 */
export const findRelatedLessons = (currentLessonId, limit = 3) => {
  const currentLesson = findLessonById(currentLessonId);
  if (!currentLesson || !Array.isArray(currentLesson.tags) || currentLesson.tags.length === 0) {
    return [];
  }

  // Find lessons that share tags with the current lesson
  const relatedLessons = lessonsData
    .filter(lesson => {
      // Don't include the current lesson
      if (lesson.id === currentLessonId) return false;

      // Check if the lesson has tags
      if (!Array.isArray(lesson.tags) || lesson.tags.length === 0) return false;

      // Check if any tags match
      return lesson.tags.some(tag => currentLesson.tags.includes(tag));
    })
    .map(lesson => {
      // Calculate how many tags match
      const matchingTags = lesson.tags.filter(tag => currentLesson.tags.includes(tag));
      return {
        ...lesson,
        matchScore: matchingTags.length
      };
    })
    // Sort by matching tag count (highest first)
    .sort((a, b) => b.matchScore - a.matchScore);

  // Return limited number of related lessons
  return relatedLessons.slice(0, limit);
};

/**
 * Get lessons filtered by tag and/or level
 * @param {string} tag - Tag to filter by (optional)
 * @param {number} level - Level to filter by (optional)
 * @returns {object[]} Filtered lessons
 */
export const getFilteredLessons = (tag, level) => {
  return lessonsData.filter(lesson => {
    // If no filters are applied, return all lessons
    if (!tag && !level) return true;

    // Filter by tag if specified
    if (tag && (!lesson.tags || !lesson.tags.includes(tag))) {
      return false;
    }

    // Filter by level if specified
    if (level && lesson.level !== level) {
      return false;
    }

    return true;
  });
};

// Re-export stream utilities for convenience
export {
  findStreamById,
  findStreamByLessonId,
  findNextStream,
  getAllStreams,
  calculateStreamCompletion,
  isStreamCompleted
};