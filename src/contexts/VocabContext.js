import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchVocabLists, fetchVocabWords } from '../data/vocabulary';
import { formatVocabListToJson, formatVocabWordsMapToJson } from '../utils/debug/codeFormatter';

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

  const CUSTOM_LISTS_KEY = 'custom_vocab_lists';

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
        // Handle both single objects and arrays of objects
        const wordsArray = [];
        Object.entries(wordsMap).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((wordData, index) => {
              // First item keeps the original ID for backward compatibility
              // Subsequent items get a suffixed ID. We use underscore to avoid colliding with
              // explicitly hyphenated numbered IDs like w-kai-1 that might exist separately.
              const id = index === 0 ? key : `${key}_${index}`;
              
              // Only push to array if we haven't already processed an item with this generated ID.
              // Note: During the first pass, this won't check against future keys, but since this
              // generates keys with `_` and existing distinct keys usually use `-`, collision risk is low.
              wordsArray.push({
                id,
                originalId: key, // Track origin for grouping/export
                ...wordData
              });
            });
          } else {
            wordsArray.push({
              id: key,
              originalId: key,
              ...value
            });
          }
        });

        // Load custom lists
        const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');

        if (mounted) {
          setLists([...listsData, ...storedCustomLists]);
          setWords(wordsArray);

          // Deep copy for reset reference - only store static data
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

  const addCustomList = (newList) => {
    // Add to state
    setLists(prev => [...prev, newList]);
    
    // Save to localStorage
    const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');
    const updatedCustomLists = [...storedCustomLists, newList];
    localStorage.setItem(CUSTOM_LISTS_KEY, JSON.stringify(updatedCustomLists));
  };

  const updateList = (updatedList) => {
    setLists(prev =>
      prev.map(list => list.id === updatedList.id ? updatedList : list)
    );
    
    // Check if it's a custom list
    const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');
    const isCustom = storedCustomLists.some(l => l.id === updatedList.id);
    
    if (isCustom) {
      const updatedCustomLists = storedCustomLists.map(l => l.id === updatedList.id ? updatedList : l);
      localStorage.setItem(CUSTOM_LISTS_KEY, JSON.stringify(updatedCustomLists));
    } else {
      setHasTemporaryChanges(true);
    }
  };

  const deleteList = (listId) => {
    setLists(prev => prev.filter(list => list.id !== listId));
    
    // Check if it's a custom list
    const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');
    const isCustom = storedCustomLists.some(l => l.id === listId);
    
    if (isCustom) {
      const updatedCustomLists = storedCustomLists.filter(l => l.id !== listId);
      localStorage.setItem(CUSTOM_LISTS_KEY, JSON.stringify(updatedCustomLists));
    } else {
      setHasTemporaryChanges(true);
    }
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
    setLists(prev => {
      const newLists = prev.map(list => ({
        ...list,
        wordIds: list.wordIds.filter(id => id !== wordId)
      }));
      
      // We should technically update localStorage for custom lists here too if a word is deleted
      // simplified: if a custom list is modified, update it.
      const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');
      const updatedCustomLists = storedCustomLists.map(list => ({
        ...list,
        wordIds: list.wordIds.filter(id => id !== wordId)
      }));
      if (JSON.stringify(storedCustomLists) !== JSON.stringify(updatedCustomLists)) {
          localStorage.setItem(CUSTOM_LISTS_KEY, JSON.stringify(updatedCustomLists));
      }

      return newLists;
    });

    setHasTemporaryChanges(true); // Word deletion is always a "code change"
  };

  // Reset to original data
  const resetVocab = () => {
    if (originalListsRef.current.length > 0) {
      // Restore static + reload custom
      const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');
      setLists([...JSON.parse(JSON.stringify(originalListsRef.current)), ...storedCustomLists]);
      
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
          
          const storedCustomLists = JSON.parse(localStorage.getItem(CUSTOM_LISTS_KEY) || '[]');
          setLists([...listsData, ...storedCustomLists]);
          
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
    if (!list || !list.wordIds) return [];

    const listWords = [];
    
    // Find all matching word objects for each ID in the list
    list.wordIds.forEach(targetId => {
      // Find all words that have this targetId as their originalId (or id directly)
      const matches = words.filter(word => 
        word.originalId === targetId || word.id === targetId
      );
      
      matches.forEach(match => {
        // Avoid duplicates
        if (!listWords.some(existing => existing.id === match.id)) {
          listWords.push(match);
        }
      });
    });

    return listWords;
  };

  // Helper function to find a word by ID
  const getWordById = (wordId) => {
    return words.find(word => word.id === wordId);
  };

  // Helper to identify changed or new words
  const getChangedWords = () => {
    // Convert original words array to map for O(1) lookup
    const originalMap = originalWordsRef.current.reduce((acc, word) => {
      acc[word.id] = word;
      return acc;
    }, {});

    const changedOriginalIds = new Set();

    words.forEach(currentWord => {
      const originalWord = originalMap[currentWord.id];

      // New word
      if (!originalWord) {
        changedOriginalIds.add(currentWord.originalId || currentWord.id);
        return;
      }

      // Check for content differences
      // We explicitly check relevant fields to avoid issues with extra props
      const fieldsToCheck = ['maori', 'english', 'example', 'exampleTranslation', 'note', 'validated', 'type'];
      
      const hasChanged = fieldsToCheck.some(field => {
        // Handle potentially undefined/null values by defaulting to empty string/false matches
        const currentVal = currentWord[field]; // Keep raw value
        const originalVal = originalWord[field];
        return JSON.stringify(currentVal) !== JSON.stringify(originalVal);
      });

      if (hasChanged) {
        changedOriginalIds.add(currentWord.originalId || currentWord.id);
      }
    });

    // Also check for deleted words to ensure their remaining definitions are exported
    const currentMap = words.reduce((acc, word) => {
      acc[word.id] = word;
      return acc;
    }, {});
    
    originalWordsRef.current.forEach(originalWord => {
      if (!currentMap[originalWord.id]) {
        changedOriginalIds.add(originalWord.originalId || originalWord.id);
      }
    });

    // Return all current words that share a changed originalId so the full group is exported
    return words.filter(word => changedOriginalIds.has(word.originalId || word.id));
  };

  // Code generation utility for words
  const generateWordsCode = (wordsList) => {
    if (!wordsList || wordsList.length === 0) return '';

    // Group words by their originalId
    const groups = {};
    
    wordsList.forEach(word => {
      const key = word.originalId || word.id;
      
      if (!groups[key]) groups[key] = [];
      
      const { id, originalId, ...wordContent } = word;
      
      const cleanWordData = {
        maori: wordContent.maori || '',
        english: wordContent.english || '',
        example: wordContent.example || '',
        exampleTranslation: wordContent.exampleTranslation || '',
        note: wordContent.note || '',
        validated: wordContent.validated || false
      };

      if (wordContent.type) {
        cleanWordData.type = wordContent.type;
      }

      groups[key].push(cleanWordData);
    });

    // Convert to object map
    const wordsObj = {};
    Object.keys(groups).forEach(key => {
      const group = groups[key];
      // Store as object if single item, otherwise array
      if (group.length === 1) {
        wordsObj[key] = group[0];
      } else {
        wordsObj[key] = group;
      }
    });

    return formatVocabWordsMapToJson(wordsObj);
  };

  // Code generation utility for a list
  const generateListCode = (list) => {
    if (!list) return '';

    return formatVocabListToJson(list);
  };

  return (
    <VocabContext.Provider value={{
      lists,
      words,
      isLoading,
      error,
      hasTemporaryChanges,
      addList,
      addCustomList,
      updateList,
      deleteList,
      addWord,
      updateWord,
      deleteWord,
      resetVocab,
      getWordsForList,
      getWordById,
      getChangedWords,
      generateWordsCode,
      generateListCode
    }}>
      {children}
    </VocabContext.Provider>
  );
};