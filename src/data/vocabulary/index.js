// This file dynamically imports all vocabulary lists and exports them as an array
import verbs from './lists/verbs';
import top1000 from './lists/top1000';
import colors from './lists/colors';
import family from './lists/family';

/**
 * All vocabulary lists array
 * To add a new vocabulary list:
 * 1. Create a new file in the lists directory (e.g., animals.js)
 * 2. Export the vocabulary list object as default
 * 3. Import it here and add it to the vocabularyLists array
 */

export const vocabularyLists = [
  verbs,
  top1000,
  colors,
  family
];

/**
 * Find a vocabulary list by ID
 * @param {string} id - The vocabulary list ID to find
 * @returns {Object|undefined} - The vocabulary list object if found, undefined otherwise
 */
export const findVocabListById = (id) => {
  return vocabularyLists.find(list => list.id === id);
};

/**
 * Get statistics for a vocabulary list based on user progress
 * @param {string} listId - The vocabulary list ID
 * @param {Object} vocabularyProgress - The user's vocabulary progress from ProgressContext
 * @returns {Object} - Statistics about the vocabulary list
 */
export const getVocabListStats = (listId, vocabularyProgress = {}) => {
  const list = findVocabListById(listId);
  if (!list) return null;
  
  // Handle case where vocabularyProgress might be undefined or missing properties
  const knownWords = Array.isArray(vocabularyProgress?.knownWords) ? vocabularyProgress.knownWords : [];
  const learningWords = Array.isArray(vocabularyProgress?.learningWords) ? vocabularyProgress.learningWords : [];
  
  const totalWords = list.words.length;
  const knownCount = list.words.filter(word => knownWords.includes(word.id)).length;
  const learningCount = list.words.filter(word => learningWords.includes(word.id)).length;
  
  return {
    totalWords,
    knownCount,
    learningCount,
    masteryPercentage: totalWords > 0 ? Math.round((knownCount / totalWords) * 100) : 0
  };
};