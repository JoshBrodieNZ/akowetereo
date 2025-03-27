// This file dynamically imports all lesson modules and exports them as an array
import intro1 from './modules/intro-1';
import intro2 from './modules/intro-2';
import lesson1 from './modules/lesson-1';
import lesson2 from './modules/lesson-2';
import lesson3 from './modules/lesson-3';
import lesson4 from './modules/lesson-4';
import lesson5 from './modules/lesson-5';
import lesson6 from './modules/lesson-6';
import lesson7 from './modules/lesson-7';
import lesson8 from './modules/lesson-8';
import lesson9 from './modules/lesson-9';
import lesson10 from './modules/lesson-10';
import lesson11 from './modules/lesson-11';
import lesson12 from './modules/lesson-12';
import lessonTest from './modules/lesson-test';

/**
 * All lesson modules array
 * To add a new lesson:
 * 1. Create a new file in the modules directory (e.g., lesson-2.js)
 * 2. Export the lesson object as default
 * 3. Import it here and add it to the lessonsData array
 */

export const lessonsData = [
  intro1,
  intro2,
  lesson1,
  lesson2,
  lesson3,
  lesson4,
  lesson5,
  lesson6,
  lesson7,
  lesson8,
  lesson9,
  lesson10,
  lesson11,
  lesson12,
  lessonTest,
];

/**
 * Find a lesson by ID
 * @param {string} id - The lesson ID to find
 * @returns {Object|undefined} - The lesson object if found, undefined otherwise
 */
export const findLessonById = (id) => {
  return lessonsData.find(lesson => lesson.id === id);
};

/**
 * Find the next lesson in sequence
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