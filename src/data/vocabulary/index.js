import { getVersion } from '../../utils/version';

/**
 * Main vocabulary module
 * 
 * This file exported the vocabulary lists and utility functions.
 * Now refactored to fetch data asynchronously.
 */

// INITIAL EMPTY STATES
export const vocabularyLists = [];

// Cache promises to prevent duplicate requests
let fetchListsPromise = null;
let fetchWordsPromise = null;

// Helper to clear cache
export const invalidateVocabCache = () => {
    fetchListsPromise = null;
    fetchWordsPromise = null;
};

/**
 * Fetch vocabulary lists from JSON
 * @param {boolean} forceRefresh - specific handling to bypass cache
 * @returns {Promise<Array>}
 */
export const fetchVocabLists = async (forceRefresh = false) => {
  if (forceRefresh) {
    fetchListsPromise = null;
  }

  if (fetchListsPromise && !forceRefresh) {
    return fetchListsPromise;
  }

  fetchListsPromise = (async () => {
    try {
      const version = await getVersion();
      const response = await fetch(`/data/vocabulary-lists.json?v=${version}`);
      if (!response.ok) {
        throw new Error(`Failed to load vocabulary lists: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching vocabulary lists:', error);
      fetchListsPromise = null;
      return [];
    }
  })();

  return fetchListsPromise;
};

/**
 * Fetch all vocabulary words from JSON
 * @param {boolean} forceRefresh - specific handling to bypass cache
 * @returns {Promise<Object>} Map of word ID -> word object
 */
export const fetchVocabWords = async (forceRefresh = false) => {
  if (forceRefresh) {
    fetchWordsPromise = null;
  }

  if (fetchWordsPromise && !forceRefresh) {
    return fetchWordsPromise;
  }

  fetchWordsPromise = (async () => {
    try {
      const version = await getVersion();
      const response = await fetch(`/data/vocabulary-words.json?v=${version}`);
      if (!response.ok) {
        throw new Error(`Failed to load vocabulary words: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching vocabulary words:', error);
      fetchWordsPromise = null;
      return {};
    }
  })();

  return fetchWordsPromise;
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