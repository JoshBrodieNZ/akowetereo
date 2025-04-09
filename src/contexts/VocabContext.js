import React, { createContext, useContext, useState } from 'react';
import { vocabularyLists } from '../data/vocabulary';
import { wordCollections } from '../data/vocabulary/words';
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
  // Initialize with the original data from vocabulary files
  const [lists, setLists] = useState(vocabularyLists);
  
  // Combine all words from all collections into a single array
  const initialWords = [];
  wordCollections.forEach(collection => {
    Object.entries(collection.words).forEach(([id, wordData]) => {
      initialWords.push({
        id,
        ...wordData
      });
    });
  });
  
  const [words, setWords] = useState(initialWords);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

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
    setLists(vocabularyLists);
    
    const resetWords = [];
    wordCollections.forEach(collection => {
      Object.entries(collection.words).forEach(([id, wordData]) => {
        resetWords.push({
          id,
          ...wordData
        });
      });
    });
    
    setWords(resetWords);
    setHasTemporaryChanges(false);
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