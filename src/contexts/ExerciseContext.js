import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchExercises } from '../data/exercises/exercisesData';
import { formatExerciseToJsCode } from '../utils/debug/codeFormatter';

/**
 * ExerciseContext
 * 
 * This context provides access to exercise data with support for temporary changes.
 * It handles state management for exercise editing, including:
 * - Local state caching for exercises
 * - Tracking whether temporary changes have been made
 * - CRUD operations for exercises
 * - Reset functionality to restore original data
 * - Code generation utilities for exporting edited content
 */
const ExerciseContext = createContext();

export default ExerciseContext;

export const useExercises = () => useContext(ExerciseContext);

export const ExerciseProvider = ({ children }) => {
  // Initialize with empty array
  const [exercises, setExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Store original data for reset functionality
  const originalExercisesRef = useRef([]);

  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch exercises on mount
  useEffect(() => {
    let mounted = true;

    const loadExercises = async () => {
      try {
        setIsLoading(true);
        const data = await fetchExercises();

        if (mounted) {
          setExercises(data);
          originalExercisesRef.current = JSON.parse(JSON.stringify(data));
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error("Failed to load exercises:", err);
          setError(err);
          setIsLoading(false);
        }
      }
    };

    loadExercises();

    return () => {
      mounted = false;
    };
  }, []);

  // CRUD operations for exercises
  const addExercise = (newExercise) => {
    setExercises(prev => [...prev, newExercise]);
    setHasTemporaryChanges(true);
  };

  const updateExercise = (updatedExercise) => {
    setExercises(prev =>
      prev.map(exercise => exercise.id === updatedExercise.id ? updatedExercise : exercise)
    );
    setHasTemporaryChanges(true);
  };

  const deleteExercise = (exerciseId) => {
    setExercises(prev => prev.filter(exercise => exercise.id !== exerciseId));
    setHasTemporaryChanges(true);
  };

  // Reset to original data
  const resetExercises = () => {
    if (originalExercisesRef.current.length > 0) {
      setExercises(JSON.parse(JSON.stringify(originalExercisesRef.current)));
      setHasTemporaryChanges(false);
    } else {
      fetchExercises().then(data => {
        setExercises(data);
        originalExercisesRef.current = data;
        setHasTemporaryChanges(false);
      });
    }
  };

  // Helper function to find an exercise by ID
  const findExerciseById = (exerciseId) => {
    return exercises.find(exercise => exercise.id === exerciseId);
  };

  // Code generation utility
  const generateExerciseCode = (exercise) => {
    if (!exercise) return '';

    return formatExerciseToJsCode(exercise);
  };

  return (
    <ExerciseContext.Provider value={{
      exercises,
      isLoading,
      error,
      hasTemporaryChanges,
      addExercise,
      updateExercise,
      deleteExercise,
      resetExercises,
      findExerciseById,
      generateExerciseCode
    }}>
      {children}
    </ExerciseContext.Provider>
  );
};