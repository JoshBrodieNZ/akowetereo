/**
 * Central database of all vocabulary words
 * 
 * This file exports all vocabulary words available in the application.
 * Each word has a unique ID that is consistent across all vocabulary lists.
 * This ensures that progress tracking is consistent regardless of which
 * list a user is practicing from.
 */

// Import all word modules
import commonWords from './common';
import colorWords from './colors';
import familyWords from './family';
import feelingWords from './feelings';
import top1000Words from './top1000';

// Export the individual word collections with their source names for debugging
export const wordCollections = [
  { name: 'common.js', words: commonWords },
  { name: 'colors.js', words: colorWords },
  { name: 'family.js', words: familyWords },
  { name: 'feelings.js', words: feelingWords },
  { name: 'top1000.js', words: top1000Words },
  // Add new word collections here as they are created
];

// Combine all words into a single map with word IDs as keys
const allWords = {
  ...commonWords,
  ...colorWords,
  ...familyWords,
  ...feelingWords,
  ...top1000Words,
  // Add more word categories as they are created
};

/**
 * Get a word by its ID
 * @param {string} id - The word ID
 * @returns {Object|undefined} The word object with id property added, or undefined if not found
 */
export const getWordById = (id) => {
  const word = allWords[id];
  if (!word) return undefined;
  // Return the word with ID added for consistency with existing code
  return { id, ...word };
};

/**
 * Get multiple words by their IDs
 * @param {string[]} ids - Array of word IDs
 * @returns {Object[]} Array of word objects (only those that exist) with id property added
 */
export const getWordsByIds = (ids) => {
  // Handle case where ids might be undefined or not an array
  if (!ids || !Array.isArray(ids)) {
    return [];
  }
  
  return ids
    .map(id => {
      if (!allWords[id]) return undefined;
      // Return the word with ID added for consistency with existing code
      return { id, ...allWords[id] };
    })
    .filter(word => word !== undefined);
};

/**
 * Get all words
 * @returns {Object} Map of all words with IDs as keys
 */
export const getAllWords = () => {
  return { ...allWords };
};

// Export the individual word modules directly for use in debugging tools
export { commonWords, colorWords, familyWords, feelingWords, top1000Words };

export default allWords;