/**
 * Main vocabulary module
 * 
 * This file exports the vocabulary lists and utility functions for working with vocabulary.
 * The new architecture separates word data from word lists to prevent duplication.
 */

// Import the vocabulary lists
import { vocabularyLists, findVocabListById, getVocabListStats } from './lists';

// Import the word database functions
import { getWordById, getWordsByIds, getAllWords } from './words';

/**
 * Get all words for a specific vocabulary list
 * @param {string} listId - The vocabulary list ID
 * @returns {Array|null} Array of word objects or null if list not found
 */
export const getWordsForList = (listId) => {
  const list = findVocabListById(listId);
  if (!list) return null;
  
  // Remove duplicates - ensure each word ID appears only once
  const uniqueWordIds = [...new Set(list.wordIds)];
  
  return getWordsByIds(uniqueWordIds);
};

/**
 * Get a filtered set of words for practice
 * @param {string} listId - The vocabulary list ID
 * @param {boolean} includeKnown - Whether to include words marked as known
 * @param {number} count - Maximum number of words to return
 * @param {Object} vocabularyProgress - User's vocabulary progress
 * @returns {Array} Array of word objects for practice
 */
export const getWordsForPractice = (listId, includeKnown, count, vocabularyProgress) => {
  const list = findVocabListById(listId);
  if (!list) return [];
  
  // Get known words array or empty array if not defined
  const knownWords = vocabularyProgress?.knownWords || [];
  
  // Filter words based on settings
  let wordIds = [...list.wordIds];
  
  // Remove duplicates - ensure each word ID appears only once
  wordIds = [...new Set(wordIds)];
  
  if (!includeKnown) {
    wordIds = wordIds.filter(id => !knownWords.includes(id));
  }
  
  // If no words available, use all words
  if (wordIds.length === 0) {
    wordIds = [...new Set([...list.wordIds])];
  }
  
  // Shuffle and limit to requested count
  const shuffled = [...wordIds].sort(() => 0.5 - Math.random());
  const selectedIds = shuffled.slice(0, Math.min(count, shuffled.length));
  
  // Get the full word objects
  return getWordsByIds(selectedIds);
};

// Export all the vocabulary functionality
export {
  vocabularyLists,
  findVocabListById,
  getVocabListStats,
  getWordById,
  getAllWords
};