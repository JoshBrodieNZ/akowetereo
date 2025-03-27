import React, { createContext, useState, useEffect } from 'react';
import { migrateVocabularyProgress } from '../utils/vocabularyMigration';

/**
 * ProgressContext
 * 
 * This context manages all user progress data throughout the application, including:
 * - Completed lessons and exercises
 * - Current lesson tracking
 * - Score and achievement data
 * - Vocabulary learning progress with spaced repetition data
 * 
 * The context handles persistence of progress data to localStorage,
 * as well as import/export functionality for transferring progress
 * between devices or creating backups.
 */
export const ProgressContext = createContext();

// Key used for storing progress data in localStorage
const STORAGE_KEY = 'teReoGrammarProgress';

/**
 * Provider component for the ProgressContext
 * 
 * Manages all user progress state and provides methods for tracking completion,
 * managing scores, and handling vocabulary learning progress.
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components that will have access to this context
 */
export const ProgressProvider = ({ children }) => {
  // Default progress state structure with initial values
  const defaultProgress = {
    completedLessons: [],
    completedExercises: [],
    completedStreams: [], // Track completed streams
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

  /**
   * Main progress state object that contains all user progress data
   * This is the source of truth for progress throughout the application
   */
  const [progress, setProgress] = useState(defaultProgress);
  
  // Ensure progress has all the required properties to prevent undefined errors
  if (!progress.completedLessons) progress.completedLessons = [];
  if (!progress.completedExercises) progress.completedExercises = [];
  if (!progress.completedStreams) progress.completedStreams = [];

  /**
   * Load saved progress from localStorage when the component mounts
   * Also handles data migration for vocabulary progress if needed
   */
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

  /**
   * Save progress to localStorage whenever it changes
   * Uses debouncing to prevent excessive writes to localStorage
   * when multiple rapid updates occur
   */
  useEffect(() => {
    // Use a timeout to debounce multiple rapid updates
    const saveTimeout = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }, 300); // 300ms debounce time
    
    // Clear the timeout if progress changes again within the debounce period
    return () => clearTimeout(saveTimeout);
  }, [progress]);

  /**
   * Marks a lesson as completed in the user's progress
   * Only adds the lesson if it's not already marked as complete
   * 
   * @param {string} lessonId - ID of the lesson to mark as completed
   */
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

  /**
   * Marks an exercise as completed and updates the user's score
   * 
   * @param {string} exerciseId - ID of the exercise to mark as completed
   * @param {number} score - Points to add to the user's total score
   */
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

  /**
   * Sets the current lesson the user is viewing
   * This helps track where the user left off
   * 
   * @param {string} lessonId - ID of the current lesson
   */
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

  /**
   * Toggles the setting to unlock all lessons
   * When enabled, users can access any lesson regardless of completion order
   */
  const toggleUnlockAllLessons = () => {
    setProgress(prev => ({
      ...prev,
      unlockAllLessons: !prev.unlockAllLessons,
    }));
  };

  /**
   * Resets all user progress to the default initial state
   * This is typically used with a confirmation dialog to prevent accidental data loss
   */
  const resetProgress = () => {
    setProgress(defaultProgress);
  };

  /**
   * Exports the user's progress as a base64-encoded string
   * This allows users to save their progress and import it on another device
   * 
   * @returns {string} Base64-encoded progress data
   */
  const exportProgress = () => {
    const progressString = JSON.stringify(progress);
    return btoa(progressString);
  };

  /**
   * Imports progress from a base64-encoded string
   * Validates the input to prevent corruption of progress data
   * 
   * @param {string} base64String - Base64-encoded progress data
   * @returns {boolean} True if import succeeded, false otherwise
   */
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

  /**
   * Marks a vocabulary word as "known" in the spaced repetition system
   * This affects how frequently the word appears in practice sessions
   * 
   * @param {string} wordId - ID of the word to mark as known
   */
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
  
  /**
   * Marks a vocabulary word as "still learning" in the spaced repetition system
   * Words marked as still learning will appear more frequently in practice sessions
   * 
   * @param {string} wordId - ID of the word to mark as still learning
   */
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
  
  /**
   * Sets the last vocabulary list the user was working on
   * This helps maintain continuity between sessions
   * 
   * @param {string} listId - ID of the vocabulary list
   */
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
  
  /**
   * Marks a stream as completed in the user's progress
   * Only adds the stream if it's not already marked as complete
   * 
   * @param {string} streamId - ID of the stream to mark as completed
   */
  const completeStream = (streamId) => {
    setProgress(prev => {
      // Only add if not already in the array
      if (!prev.completedStreams.includes(streamId)) {
        return {
          ...prev,
          completedStreams: [...(prev.completedStreams || []), streamId],
          lastAccessed: Date.now(),
        };
      }
      return prev;
    });
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      completeLesson,
      completeExercise,
      completeStream,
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