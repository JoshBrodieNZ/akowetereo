import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchVocabLists, fetchVocabWords } from '../data/vocabulary';
import { formatVocabListToJsCode, formatObjectToJsCode } from '../utils/debug/codeFormatter';

/**
 * VocabContext
 * 
 * This context provides access to vocabulary lists and words with support for temporary changes.
 * It handles state management for vocabulary editing, including:
 * - Local state caching for lists and words
 * - Tracking whether temporary changes have been made
 * - CRUD operations for lists and words
 * - Reset functionality to restore original data
 * - Code generation utilities for exporting edited content
 */
const VocabContext = createContext();

export default VocabContext;

export const useVocab = () => useContext(VocabContext);

export const VocabProvider = ({ children }) => {
  // Initialize with empty arrays
  const [lists, setLists] = useState([]);
  const [words, setWords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Store original data for reset functionality
  const originalListsRef = useRef([]);
  const originalWordsRef = useRef([]);

  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setIsLoading(true);

        // Fetch both lists and words in parallel
        const [listsData, wordsMap] = await Promise.all([
          fetchVocabLists(),
          fetchVocabWords()
        ]);

        // Convert words map to array for internal state, adding ID if needed
        // The JSON export is a map { id: { ...data } }
        const wordsArray = Object.entries(wordsMap).map(([id, wordData]) => ({
          id,
          ...wordData
        }));

        if (mounted) {
          setLists(listsData);
          setWords(wordsArray);

          // Deep copy for reset reference
          originalListsRef.current = JSON.parse(JSON.stringify(listsData));
          originalWordsRef.current = JSON.parse(JSON.stringify(wordsArray));

          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error("Failed to load vocabulary:", err);
          setError(err);
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  // CRUD operations for vocabulary lists
  const addList = (newList) => {
    setLists(prev => [...prev, newList]);
    setHasTemporaryChanges(true);
  };

  const updateList = (updatedList) => {
    setLists(prev =>
      prev.map(list => list.id === updatedList.id ? updatedList : list)
    );
    setHasTemporaryChanges(true);
  };

  const deleteList = (listId) => {
    setLists(prev => prev.filter(list => list.id !== listId));
    setHasTemporaryChanges(true);
  };

  // CRUD operations for words
  const addWord = (newWord) => {
    setWords(prev => [...prev, newWord]);
    setHasTemporaryChanges(true);
  };

  const updateWord = (updatedWord) => {
    setWords(prev =>
      prev.map(word => word.id === updatedWord.id ? updatedWord : word)
    );
    setHasTemporaryChanges(true);
  };

  const deleteWord = (wordId) => {
    setWords(prev => prev.filter(word => word.id !== wordId));

    // Also remove the word from any lists that contain it
    setLists(prev =>
      prev.map(list => ({
        ...list,
        wordIds: list.wordIds.filter(id => id !== wordId)
      }))
    );

    setHasTemporaryChanges(true);
  };

  // Reset to original data
  const resetVocab = () => {
    if (originalListsRef.current.length > 0) {
      setLists(JSON.parse(JSON.stringify(originalListsRef.current)));
      setWords(JSON.parse(JSON.stringify(originalWordsRef.current)));
      setHasTemporaryChanges(false);
    } else {
      // Fallback re-fetch
      Promise.all([fetchVocabLists(), fetchVocabWords()])
        .then(([listsData, wordsMap]) => {
          const wordsArray = Object.entries(wordsMap).map(([id, wordData]) => ({
            id,
            ...wordData
          }));
          setLists(listsData);
          setWords(wordsArray);
          originalListsRef.current = listsData;
          originalWordsRef.current = wordsArray;
          setHasTemporaryChanges(false);
        });
    }
  };

  // Helper function to get words for a specific list
  const getWordsForList = (listId) => {
    const list = lists.find(l => l.id === listId);
    if (!list) return [];

    return list.wordIds
      .map(wordId => words.find(word => word.id === wordId))
      .filter(Boolean); // Filter out any undefined values
  };

  // Helper function to find a word by ID
  const getWordById = (wordId) => {
    return words.find(word => word.id === wordId);
  };

  // Code generation utility for words
  const generateWordsCode = (wordsList) => {
    if (!wordsList || wordsList.length === 0) return '';

    // Convert array of words to object structure required by the formatObjectToJsCode utility
    const wordsObj = wordsList.reduce((acc, word) => {
      const { id, ...wordWithoutId } = word;
      // Create a clean copy with all fields explicitly included
      const cleanWordData = {
        maori: wordWithoutId.maori || '',
        english: wordWithoutId.english || '',
        example: wordWithoutId.example || '',
        exampleTranslation: wordWithoutId.exampleTranslation || '',
        note: wordWithoutId.note || '',
        validated: wordWithoutId.validated || false
      };

      acc[id] = cleanWordData;
      return acc;
    }, {});

    return `/**
 * Vocabulary words
 * 
 * Each word has a unique ID and properties for Māori term, English translation,
 * example sentences, and validation status.
 */
export default ${formatObjectToJsCode(wordsObj)};`;
  };

  // Code generation utility for a list
  const generateListCode = (list) => {
    if (!list) return '';

    return formatVocabListToJsCode(list);
  };

  return (
    <VocabContext.Provider value={{
      lists,
      words,
      isLoading,
      error,
      hasTemporaryChanges,
      addList,
      updateList,
      deleteList,
      addWord,
      updateWord,
      deleteWord,
      resetVocab,
      getWordsForList,
      getWordById,
      generateWordsCode,
      generateListCode
    }}>
      {children}
    </VocabContext.Provider>
  );
};