/**
 * Central database of all vocabulary words
 * 
 * This file exports all vocabulary words available in the application.
 * Each word has a unique ID that is consistent across all vocabulary lists.
 * This ensures that progress tracking is consistent regardless of which
 * list a user is practicing from.
 */

// Import all word modules
import verbWords from './verbs';
import commonWords from './common';
import colorWords from './colors';
import familyWords from './family';

// Combine all words into a single map with word IDs as keys
const allWords = {
  ...verbWords,
  ...commonWords,
  ...colorWords,
  ...familyWords,
  // Add more word categories as they are created
};

/**
 * Get a word by its ID
 * @param {string} id - The word ID
 * @returns {Object|undefined} The word object or undefined if not found
 */
export const getWordById = (id) => {
  return allWords[id];
};

/**
 * Get multiple words by their IDs
 * @param {string[]} ids - Array of word IDs
 * @returns {Object[]} Array of word objects (only those that exist)
 */
export const getWordsByIds = (ids) => {
  // Handle case where ids might be undefined or not an array
  if (!ids || !Array.isArray(ids)) {
    return [];
  }
  
  return ids
    .map(id => allWords[id])
    .filter(word => word !== undefined);
};

/**
 * Get all words
 * @returns {Object} Map of all words with IDs as keys
 */
export const getAllWords = () => {
  return { ...allWords };
};

export default allWords;