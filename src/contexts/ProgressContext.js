import React, { createContext, useState, useEffect } from 'react';
import { migrateVocabularyProgress } from '../utils/vocabularyMigration';

export const ProgressContext = createContext();

const STORAGE_KEY = 'teReoGrammarProgress';

export const ProgressProvider = ({ children }) => {
  // Default progress state
  const defaultProgress = {
    completedLessons: [],
    completedExercises: [],
    currentLesson: null,
    score: 0,
    lastAccessed: Date.now(),
    unlockAllLessons: false, // Add default value for unlockAllLessons
    vocabularyProgress: {
      knownWords: [], // Array of word IDs that are "known"
      learningWords: [], // Array of word IDs currently being learned
      wordHistory: {}, // Object mapping wordId to {lastSeen, correctCount, incorrectCount}
      lastWordList: null // Last vocabulary list the user was working on
    }
  };

  // State to hold the user's progress
  const [progress, setProgress] = useState(defaultProgress);

  // Load progress from localStorage on initial load
  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    if (savedProgress) {
      try {
        // Parse the saved progress
        let parsedProgress = JSON.parse(savedProgress);
        
        // Migrate vocabulary progress data to new word ID structure
        parsedProgress = migrateVocabularyProgress(parsedProgress);
        
        // Set the migrated progress
        setProgress(parsedProgress);
      } catch (error) {
        console.error('Failed to parse saved progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes, with debouncing
  useEffect(() => {
    // Use a timeout to debounce multiple rapid updates
    const saveTimeout = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }, 300); // 300ms debounce time
    
    // Clear the timeout if progress changes again within the debounce period
    return () => clearTimeout(saveTimeout);
  }, [progress]);

  // Mark a lesson as completed
  const completeLesson = (lessonId) => {
    setProgress(prev => {
      // Only add if not already in the array
      if (!prev.completedLessons.includes(lessonId)) {
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
          lastAccessed: Date.now(),
        };
      }
      return prev;
    });
  };

  // Mark an exercise as completed and update score
  const completeExercise = (exerciseId, score) => {
    setProgress(prev => {
      return {
        ...prev,
        completedExercises: [...prev.completedExercises, exerciseId],
        score: prev.score + score,
        lastAccessed: Date.now(),
      };
    });
  };

  // Set the current lesson
  const setCurrentLesson = (lessonId) => {
    setProgress(prev => {
      // Only update if the current lesson has changed
      if (prev.currentLesson !== lessonId) {
        return {
          ...prev,
          currentLesson: lessonId,
          lastAccessed: Date.now(),
        };
      }
      return prev;
    });
  };

  // Toggle unlock all lessons setting
  const toggleUnlockAllLessons = () => {
    setProgress(prev => ({
      ...prev,
      unlockAllLessons: !prev.unlockAllLessons,
    }));
  };

  // Reset all progress
  const resetProgress = () => {
    setProgress(defaultProgress);
  };

  // Export progress as base64
  const exportProgress = () => {
    const progressString = JSON.stringify(progress);
    return btoa(progressString);
  };

  // Import progress from base64
  const importProgress = (base64String) => {
    try {
      const progressString = atob(base64String);
      const importedProgress = JSON.parse(progressString);
      setProgress(importedProgress);
      return true;
    } catch (error) {
      console.error('Failed to import progress:', error);
      return false;
    }
  };

  // Mark a word as known
  const markWordAsKnown = (wordId) => {
    setProgress(prev => {
      // Ensure vocabularyProgress exists
      const vocabularyProgress = prev.vocabularyProgress || {
        knownWords: [],
        learningWords: [],
        wordHistory: {},
        lastWordList: null
      };
      
      // Get the existing word history or create a new one
      const wordHistory = vocabularyProgress.wordHistory?.[wordId] || {
        lastSeen: 0,
        correctCount: 0,
        incorrectCount: 0
      };
      
      // Update the word history
      const updatedWordHistory = {
        ...wordHistory,
        lastSeen: Date.now(),
        correctCount: wordHistory.correctCount + 1
      };
      
      // Add to known words if not already included
      let knownWords = [...(vocabularyProgress.knownWords || [])];
      if (!knownWords.includes(wordId)) {
        knownWords.push(wordId);
      }
      
      // Remove from learning words if present
      const learningWords = (vocabularyProgress.learningWords || []).filter(id => id !== wordId);
      
      return {
        ...prev,
        vocabularyProgress: {
          ...vocabularyProgress,
          knownWords,
          learningWords,
          wordHistory: {
            ...(vocabularyProgress.wordHistory || {}),
            [wordId]: updatedWordHistory
          }
        }
      };
    });
  };
  
  // Mark a word as still learning
  const markWordAsLearning = (wordId) => {
    setProgress(prev => {
      // Ensure vocabularyProgress exists
      const vocabularyProgress = prev.vocabularyProgress || {
        knownWords: [],
        learningWords: [],
        wordHistory: {},
        lastWordList: null
      };
      
      // Get the existing word history or create a new one
      const wordHistory = vocabularyProgress.wordHistory?.[wordId] || {
        lastSeen: 0,
        correctCount: 0,
        incorrectCount: 0
      };
      
      // Update the word history
      const updatedWordHistory = {
        ...wordHistory,
        lastSeen: Date.now(),
        incorrectCount: wordHistory.incorrectCount + 1
      };
      
      // Remove from known words if present
      const knownWords = (vocabularyProgress.knownWords || []).filter(id => id !== wordId);
      
      // Add to learning words if not already included
      let learningWords = [...(vocabularyProgress.learningWords || [])];
      if (!learningWords.includes(wordId)) {
        learningWords.push(wordId);
      }
      
      return {
        ...prev,
        vocabularyProgress: {
          ...vocabularyProgress,
          knownWords,
          learningWords,
          wordHistory: {
            ...(vocabularyProgress.wordHistory || {}),
            [wordId]: updatedWordHistory
          }
        }
      };
    });
  };
  
  // Set the last vocabulary list the user was working on
  const setLastWordList = (listId) => {
    setProgress(prev => {
      // Ensure vocabularyProgress exists
      const vocabularyProgress = prev.vocabularyProgress || {
        knownWords: [],
        learningWords: [],
        wordHistory: {},
        lastWordList: null
      };
      
      return {
        ...prev,
        vocabularyProgress: {
          ...vocabularyProgress,
          lastWordList: listId
        }
      };
    });
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      completeLesson,
      completeExercise,
      setCurrentLesson,
      toggleUnlockAllLessons,
      resetProgress,
      exportProgress,
      importProgress,
      markWordAsKnown,
      markWordAsLearning,
      setLastWordList
    }}>
      {children}
    </ProgressContext.Provider>
  );
};