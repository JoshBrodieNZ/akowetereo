import React, { createContext, useState, useEffect, useCallback } from 'react';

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
    completedModules: [], // Track completed modules
    completedStreams: [], // Track completed streams (legacy, same as modules)
    lessonExercises: {}, // Track embedded exercises completed within lessons
    currentLesson: null,
    currentSlide: 0, // Track current slide in current lesson
    lessonProgress: {}, // Track progress per lesson
    lastAccessed: Date.now(),
    unlockAllLessons: false, // Add default value for unlockAllLessons
    activeStreamId: 'grammar-stream', // Default to grammar-stream
    vocabularyProgress: {
      knownWords: [], // Array of word IDs that are "known"
      learningWords: [], // Array of word IDs currently being learned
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
  if (!progress.completedModules) progress.completedModules = [];
  if (!progress.completedStreams) progress.completedStreams = [];
  if (!progress.lessonExercises) progress.lessonExercises = {};
  if (!progress.lessonProgress) progress.lessonProgress = {};
  if (!progress.currentSlide) progress.currentSlide = 0;
  if (!progress.activeStreamId) progress.activeStreamId = 'grammar-stream';

  /**
   * Load saved progress from localStorage when the component mounts
   * Also handles data migration for vocabulary progress if needed
   */
  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    if (savedProgress) {
      try {
        // Parse the saved progress
        const parsedProgress = JSON.parse(savedProgress);
        
        // Set the parsed progress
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
      // Remove progress for this lesson so it starts at the beginning next time
      const lessonProgress = prev.lessonProgress || {};
      const newLessonProgress = { ...lessonProgress };
      delete newLessonProgress[lessonId];

      const updates = {
        ...prev,
        lessonProgress: newLessonProgress,
        lastAccessed: Date.now(),
      };

      // Only add to completed list if not already there
      if (!prev.completedLessons.includes(lessonId)) {
        updates.completedLessons = [...prev.completedLessons, lessonId];
      }
      
      return updates;
    });
  };

  /**
   * Marks an exercise as completed
   * 
   * @param {string} exerciseId - ID of the exercise to mark as completed
   */
  const completeExercise = (exerciseId) => {
    setProgress(prev => {
      // Only add if not already in the array
      if (!prev.completedExercises.includes(exerciseId)) {
        return {
          ...prev,
          completedExercises: [...prev.completedExercises, exerciseId],
          lastAccessed: Date.now(),
        };
      }
      return prev;
    });
  };

  /**
   * Sets the current lesson and slide the user is viewing
   * This helps track where the user left off
   * 
   * @param {string} lessonId - ID of the current lesson
   * @param {number} slideIndex - Optional index of the current slide
   */
  const setCurrentLesson = (lessonId, slideIndex) => {
    setProgress(prev => {
      // Initialize lessonProgress if it doesn't exist
      const lessonProgress = prev.lessonProgress || {};
      
      // Determine the slide index to use
      // If slideIndex is provided, use it
      // Otherwise, try to find saved progress for this lesson
      // Default to 0 if no progress is saved
      let targetSlide = slideIndex;
      if (targetSlide === undefined) {
        targetSlide = lessonProgress[lessonId]?.currentSlide || 0;
      }
      
      // Update both lesson and slide if they have changed
      if (prev.currentLesson !== lessonId || prev.currentSlide !== targetSlide) {
        return {
          ...prev,
          currentLesson: lessonId,
          currentSlide: targetSlide,
          lessonProgress: {
            ...lessonProgress,
            [lessonId]: {
              ...lessonProgress[lessonId],
              currentSlide: targetSlide,
              lastAccessed: Date.now()
            }
          },
          lastAccessed: Date.now(),
        };
      }
      return prev;
    });
  };
  
  /**
   * Updates the current slide for the current lesson
   * 
   * @param {number} slideIndex - Index of the current slide
   */
  const setCurrentSlide = (slideIndex) => {
    setProgress(prev => {
      const currentLessonId = prev.currentLesson;
      
      // If no lesson is active, just update global slide (fallback)
      if (!currentLessonId) {
        return {
          ...prev,
          currentSlide: slideIndex,
          lastAccessed: Date.now(),
        };
      }
      
      // Update lesson-specific progress
      const lessonProgress = prev.lessonProgress || {};
      
      return {
        ...prev,
        currentSlide: slideIndex,
        lessonProgress: {
          ...lessonProgress,
          [currentLessonId]: {
            ...lessonProgress[currentLessonId],
            currentSlide: slideIndex,
            lastAccessed: Date.now()
          }
        },
        lastAccessed: Date.now(),
      };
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
    localStorage.removeItem('custom_vocab_lists');
    setProgress(defaultProgress);
  };

  /**
   * Exports the user's progress and custom lists as a base64-encoded string
   * This allows users to save their progress and import it on another device
   * 
   * @returns {string} Base64-encoded progress data
   */
  const exportProgress = () => {
    // Include custom vocabulary lists in the export
    const customVocabLists = JSON.parse(localStorage.getItem('custom_vocab_lists') || '[]');
    
    // Create export object with both progress and content
    const exportData = { 
      ...progress, 
      customVocabLists 
    };
    
    const progressString = JSON.stringify(exportData);
    return btoa(progressString);
  };

  /**
   * Imports progress and custom lists from a base64-encoded string
   * Validates the input to prevent corruption of progress data
   * 
   * @param {string} base64String - Base64-encoded progress data
   * @returns {boolean} True if import succeeded, false otherwise
   */
  const importProgress = (base64String) => {
    try {
      const progressString = atob(base64String);
      const importedData = JSON.parse(progressString);
      
      // Handle custom vocabulary lists if present
      if (importedData.customVocabLists) {
        localStorage.setItem('custom_vocab_lists', JSON.stringify(importedData.customVocabLists));
        // Remove from progress object to keep state clean
        delete importedData.customVocabLists;
      }
      
      setProgress(importedData);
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
        lastWordList: null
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
          learningWords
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
        lastWordList: null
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
          learningWords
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
   * Marks a module as completed in the user's progress
   * 
   * @param {string} moduleId - ID of the module to mark as completed
   */
  const completeModule = (moduleId) => {
    setProgress(prev => {
      // Only add if not already in the array
      if (!prev.completedModules?.includes(moduleId)) {
        return {
          ...prev,
          completedModules: [...(prev.completedModules || []), moduleId],
          completedStreams: [...(prev.completedStreams || []), moduleId], // Support legacy
          lastAccessed: Date.now(),
        };
      }
      return prev;
    });
  };

  /**
   * Marks a stream as completed in the user's progress
   * 
   * @param {string} streamId - ID of the stream to mark as completed
   */
  const completeStream = (streamId) => {
    // Alias to completeModule since modules are the old streams
    completeModule(streamId);
  };

  /**
   * Marks an exercise as completed within a lesson
   * 
   * @param {string} lessonId - ID of the lesson containing the exercise
   * @param {string} exerciseId - ID of the exercise to mark as completed
   */
  const completeExerciseInLesson = (lessonId, exerciseId) => {
    // Ensure we have valid parameters
    if (!lessonId || !exerciseId) {
      console.error('Missing required parameters for completeExerciseInLesson:', { lessonId, exerciseId });
      return;
    }
    
    console.log('ProgressContext: Recording exercise completion:', { 
      lessonId, 
      exerciseId
    });
    
    setProgress(prev => {
      return {
        ...prev,
        lessonExercises: {
          ...prev.lessonExercises,
          [`${lessonId}_${exerciseId}`]: {
            completed: true,
            timestamp: Date.now()
          }
        },
        lastAccessed: Date.now(),
      };
    });
  };

  /**
   * Checks if an exercise within a lesson has been completed
   * 
   * @param {string} lessonId - ID of the lesson
   * @param {string} exerciseId - ID of the exercise
   * @returns {Object|null} Exercise completion status or null if not completed
   */
  const getExerciseInLessonStatus = (lessonId, exerciseId) => {
    return progress.lessonExercises?.[`${lessonId}_${exerciseId}`] || null;
  };

  /**
   * Gets the progress for a specific lesson
   * 
   * @param {string} lessonId - ID of the lesson
   * @returns {Object|null} Lesson progress object or null
   */
  const getLessonProgress = (lessonId) => {
    return progress.lessonProgress?.[lessonId] || null;
  };

  /**
   * Resets progress for a specific lesson
   * 
   * @param {string} lessonId - ID of the lesson to reset
   */
  const resetLessonProgress = (lessonId) => {
    setProgress(prev => {
      const lessonProgress = prev.lessonProgress || {};
      const newLessonProgress = { ...lessonProgress };
      delete newLessonProgress[lessonId];
      
      return {
        ...prev,
        lessonProgress: newLessonProgress,
        // Also reset current slide if this is the active lesson
        currentSlide: prev.currentLesson === lessonId ? 0 : prev.currentSlide,
        lastAccessed: Date.now(),
      };
    });
  };

  /**
   * Selection of the active stream (Focus Path)
   * 
   * @param {string} streamId - ID of the stream to select
   */
  const selectStream = useCallback((streamId) => {
    setProgress(prev => ({
      ...prev,
      activeStreamId: streamId,
      lastAccessed: Date.now()
    }));
  }, []);

  return (
    <ProgressContext.Provider value={{
      progress,
      completeLesson,
      completeExercise,
      completeExerciseInLesson,
      getExerciseInLessonStatus,
      completeModule,
      completeStream,
      setCurrentLesson,
      setCurrentSlide,
      toggleUnlockAllLessons,
      resetProgress,
      exportProgress,
      importProgress,
      markWordAsKnown,
      markWordAsLearning,
      setLastWordList,
      getLessonProgress,
      resetLessonProgress,
      selectStream
    }}>
      {children}
    </ProgressContext.Provider>
  );
};