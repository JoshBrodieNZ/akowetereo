import React, { createContext, useState, useEffect } from 'react';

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
  };

  // State to hold the user's progress
  const [progress, setProgress] = useState(defaultProgress);

  // Load progress from localStorage on initial load
  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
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

  return (
    <ProgressContext.Provider value={{
      progress,
      completeLesson,
      completeExercise,
      setCurrentLesson,
      toggleUnlockAllLessons,
      resetProgress,
      exportProgress,
      importProgress
    }}>
      {children}
    </ProgressContext.Provider>
  );
};