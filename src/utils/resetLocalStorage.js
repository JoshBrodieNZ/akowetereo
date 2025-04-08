/**
 * Utility to reset the application's localStorage data
 * This is useful during development and testing
 */

// Key used for storing progress data in localStorage
const STORAGE_KEY = 'teReoGrammarProgress';

/**
 * Resets the application progress by clearing localStorage
 * Use this function for testing purposes
 */
export const resetLocalStorage = () => {
  // Remove progress data from localStorage
  localStorage.removeItem(STORAGE_KEY);
  console.log('Local storage progress data has been reset.');
  
  // Force page reload to ensure all components reflect the reset
  window.location.reload();
};

/**
 * Clears exercises within lessons while preserving other progress
 * This is useful when testing exercise functionality
 */
/**
 * Fixes corrupted score data in localStorage
 * This can happen if the score was accidentally stored as a string
 */
export const fixScoreData = () => {
  // Get current progress
  const savedProgress = localStorage.getItem(STORAGE_KEY);
  
  if (savedProgress) {
    try {
      const progress = JSON.parse(savedProgress);
      
      // Reset score to 0 if it's not a number
      if (typeof progress.score !== 'number') {
        console.log('Fixing corrupted score data:', progress.score);
        progress.score = 0;
      }
      
      // Save modified progress back to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      console.log('Score data has been fixed.');
      
      // Force page reload
      window.location.reload();
    } catch (error) {
      console.error('Failed to fix score data:', error);
    }
  }
};

export const resetExercisesInLessons = () => {
  // Get current progress
  const savedProgress = localStorage.getItem(STORAGE_KEY);
  
  if (savedProgress) {
    try {
      const progress = JSON.parse(savedProgress);
      
      // Reset only the lessonExercises portion
      progress.lessonExercises = {};
      
      // Save modified progress back to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      console.log('Exercises within lessons have been reset.');
      
      // Force page reload
      window.location.reload();
    } catch (error) {
      console.error('Failed to reset exercises:', error);
    }
  }
};