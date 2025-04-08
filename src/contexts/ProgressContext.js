import React, { createContext, useState, useEffect } from 'react';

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
    lessonExercises: {}, // Track embedded exercises completed within lessons
    currentLesson: null,
    currentSlide: 0, // Track current slide in current lesson
    score: 0, // Initialize score as 0 (number) not null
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
  if (!progress.lessonExercises) progress.lessonExercises = {};
  if (!progress.currentSlide) progress.currentSlide = 0;
  
  // Ensure score is always a valid number (fix for null, undefined, NaN or string scores)
  if (progress.score === null || progress.score === undefined || 
      typeof progress.score !== 'number' || isNaN(progress.score)) {
    console.log('Fixing invalid score:', progress.score);
    progress.score = 0;
  }
  
  // Fix any null/undefined scores in lessonExercises
  if (progress.lessonExercises) {
    Object.keys(progress.lessonExercises).forEach(key => {
      const exercise = progress.lessonExercises[key];
      if (exercise && (exercise.score === null || exercise.score === undefined || 
                      isNaN(Number(exercise.score)))) {
        console.log(`Fixing invalid score for ${key}:`, exercise.score);
        exercise.score = 0;
      }
    });
  }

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
      // Ensure score is treated as a number
      const numericScore = typeof score === 'number' ? score : parseInt(score, 10) || 0;
      
      return {
        ...prev,
        completedExercises: [...prev.completedExercises, exerciseId],
        score: (typeof prev.score === 'number' ? prev.score : 0) + numericScore,
        lastAccessed: Date.now(),
      };
    });
  };

  /**
   * Sets the current lesson and slide the user is viewing
   * This helps track where the user left off
   * 
   * @param {string} lessonId - ID of the current lesson
   * @param {number} slideIndex - Optional index of the current slide
   */
  const setCurrentLesson = (lessonId, slideIndex = 0) => {
    setProgress(prev => {
      // Update both lesson and slide if they have changed
      if (prev.currentLesson !== lessonId || (slideIndex !== undefined && prev.currentSlide !== slideIndex)) {
        return {
          ...prev,
          currentLesson: lessonId,
          currentSlide: slideIndex,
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
      return {
        ...prev,
        currentSlide: slideIndex,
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

  /**
   * Marks an exercise as completed within a lesson and updates the user's score
   * 
   * @param {string} lessonId - ID of the lesson containing the exercise
   * @param {string} exerciseId - ID of the exercise to mark as completed
   * @param {number} score - Points to add to the user's total score
   */
  const completeExerciseInLesson = (lessonId, exerciseId, score) => {
    // Ensure we have valid parameters
    if (!lessonId || !exerciseId) {
      console.error('Missing required parameters for completeExerciseInLesson:', { lessonId, exerciseId });
      return;
    }
    
    // Always convert score to a number - very important
    const numericScore = typeof score === 'number' ? score : Number(score) || 0;
    
    console.log('ProgressContext: Recording exercise completion:', { 
      lessonId, 
      exerciseId, 
      score: numericScore,
      scoreType: typeof numericScore
    });
    
    // Only proceed if score is a valid number
    if (isNaN(numericScore)) {
      console.error('Invalid score (NaN) for exercise:', exerciseId);
      return;
    }
    
    setProgress(prev => {
      // Get previous total score - ensure it's a valid number
      const prevTotalScore = typeof prev.score === 'number' ? prev.score : 0;
      const newTotalScore = prevTotalScore + numericScore;
      
      console.log(`ProgressContext: Updating total score: ${prevTotalScore} + ${numericScore} = ${newTotalScore}`);
      
      return {
        ...prev,
        lessonExercises: {
          ...prev.lessonExercises,
          [`${lessonId}_${exerciseId}`]: {
            completed: true,
            score: numericScore,
            timestamp: Date.now()
          }
        },
        score: newTotalScore,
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

  return (
    <ProgressContext.Provider value={{
      progress,
      completeLesson,
      completeExercise,
      completeExerciseInLesson,
      getExerciseInLessonStatus,
      completeStream,
      setCurrentLesson,
      setCurrentSlide,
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