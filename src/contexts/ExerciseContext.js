import React, { createContext, useContext, useState } from 'react';
import { exercisesData } from '../data/exercises/exercisesData';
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
  // Initialize with the original data from exercise files
  const [exercises, setExercises] = useState(exercisesData);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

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
    setExercises(exercisesData);
    setHasTemporaryChanges(false);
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