import React, { createContext, useContext, useState } from 'react';
import { lessonsData } from '../data/lessons';

/**
 * LessonContext
 * 
 * This context provides access to lesson data with support for temporary changes.
 * It handles state management for lesson editing, including:
 * - Local state caching for lessons
 * - Tracking whether temporary changes have been made
 * - CRUD operations for lessons
 * - Reset functionality to restore original data
 * - Code generation utilities for exporting edited content
 */
const LessonContext = createContext();

export default LessonContext;

export const useLessons = () => useContext(LessonContext);

export const LessonProvider = ({ children }) => {
  // Initialize with the original data from lesson files
  const [lessons, setLessons] = useState(lessonsData);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // CRUD operations for lessons
  const addLesson = (newLesson) => {
    setLessons(prev => [...prev, newLesson]);
    setHasTemporaryChanges(true);
  };

  const updateLesson = (updatedLesson) => {
    setLessons(prev => 
      prev.map(lesson => lesson.id === updatedLesson.id ? updatedLesson : lesson)
    );
    setHasTemporaryChanges(true);
  };

  const deleteLesson = (lessonId) => {
    setLessons(prev => prev.filter(lesson => lesson.id !== lessonId));
    setHasTemporaryChanges(true);
  };

  // Reset to original data
  const resetLessons = () => {
    setLessons(lessonsData);
    setHasTemporaryChanges(false);
  };

  // Helper function to find a lesson by ID
  const findLessonById = (lessonId) => {
    return lessons.find(lesson => lesson.id === lessonId);
  };

  // Helper function to find next lesson in sequence
  const findNextLesson = (currentId) => {
    // Handle null or undefined input
    if (!currentId) {
      console.log('findNextLesson called with null/undefined ID');
      return null;
    }
    
    const currentIndex = lessons.findIndex(lesson => lesson.id === currentId);
    
    if (currentIndex === -1) {
      console.log(`Lesson with ID ${currentId} not found in lessonsData`); 
      return null;
    }
    
    if (currentIndex === lessons.length - 1) {
      console.log('Current lesson is the last one in the sequence');
      return null;
    }
    
    const nextLesson = lessons[currentIndex + 1];
    
    // Verify the next lesson has the required properties
    if (!nextLesson || !nextLesson.id || !nextLesson.title) {
      console.error('Invalid next lesson data:', nextLesson);
      return null;
    }
    
    return nextLesson;
  };

  // Code generation utility
  const generateLessonCode = (lesson) => {
    if (!lesson) return '';
    
    let code = `// Lesson: ${lesson.title}\n`;
    code += `export default ${JSON.stringify(lesson, null, 2)};`;
    
    // For better formatting, replace double quotes with single quotes where appropriate
    code = code.replace(/"(\w+)":/g, '$1:');
    
    return code;
  };

  return (
    <LessonContext.Provider value={{
      lessons,
      hasTemporaryChanges,
      addLesson,
      updateLesson,
      deleteLesson,
      resetLessons,
      findLessonById,
      findNextLesson,
      generateLessonCode
    }}>
      {children}
    </LessonContext.Provider>
  );
};