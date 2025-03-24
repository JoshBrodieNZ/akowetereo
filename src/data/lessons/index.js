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