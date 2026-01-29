/**
 * Main vocabulary module
 * 
 * This file exported the vocabulary lists and utility functions.
 * Now refactored to fetch data asynchronously.
 */

// INITIAL EMPTY STATES
export const vocabularyLists = [];

/**
 * Fetch vocabulary lists from JSON
 * @returns {Promise<Array>}
 */
export const fetchVocabLists = async () => {
  try {
    const response = await fetch('/data/vocabulary-lists.json');
    if (!response.ok) {
      throw new Error(`Failed to load vocabulary lists: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching vocabulary lists:', error);
    return [];
  }
};

/**
 * Fetch all vocabulary words from JSON
 * @returns {Promise<Object>} Map of word ID -> word object
 */
export const fetchVocabWords = async () => {
  try {
    const response = await fetch('/data/vocabulary-words.json');
    if (!response.ok) {
      throw new Error(`Failed to load vocabulary words: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching vocabulary words:', error);
    return {};
  }
};

// Deprecated functions that rely on static data.
// These should not be used anymore, but kept as placeholders/warnings if imported directly.

export const findVocabListById = (id) => {
  console.warn('findVocabListById called synchronously. This relies on context now.');
  return undefined;
};

export const getVocabListStats = () => ({});
export const getWordById = () => undefined;
export const getWordsByIds = () => [];
export const getAllWords = () => ({});
export const getWordsForList = () => [];
export const getWordsForPractice = () => [];

// Export all the vocabulary functionality
export {
  //   vocabularyLists, // exported above
  //   findVocabListById,
  //   getVocabListStats,
  //   getWordById,
  //   getAllWords
};