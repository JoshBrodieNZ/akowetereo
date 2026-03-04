import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { fetchLessons, fetchLessonContent } from '../data/lessons';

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
  // Initialize with empty array
  const [lessons, setLessons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Store original data for reset functionality
  const originalLessonsRef = useRef([]);

  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch lessons on mount
  useEffect(() => {
    let mounted = true;

    const loadLessons = async () => {
      try {
        setIsLoading(true);
        // This now fetches the manifest (metadata only)
        const data = await fetchLessons();

        if (mounted) {
          setLessons(data);
          originalLessonsRef.current = JSON.parse(JSON.stringify(data)); // Deep copy
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error("Failed to load lessons:", err);
          setError(err);
          setIsLoading(false);
        }
      }
    };

    loadLessons();

    return () => {
      mounted = false;
    };
  }, []);

  /**
   * Load full content for a specific lesson
   * @param {string} lessonId - ID of the lesson to load
   * @returns {Promise<Object|null>} - The full lesson object
   */
  const loadLesson = async (lessonId) => {
    // Find the lesson in current state
    const existingLesson = lessons.find(l => l.id === lessonId);

    if (!existingLesson) {
      console.warn(`Lesson ${lessonId} not found in manifest`);
      return null;
    }

    // If content is already present, return it
    if (existingLesson.content) {
      return existingLesson;
    }

    // If we have temporary changes, we might want to be careful about overwriting?
    // But basic flow: fetch content if missing.
    try {
      const courseId = existingLesson.courseId || 'misc'; // Use metadata from manifest
      const fullLesson = await fetchLessonContent(courseId, lessonId);

      if (fullLesson) {
        // Update state with full content
        setLessons(prev => prev.map(l => l.id === lessonId ? fullLesson : l));
        return fullLesson;
      }
    } catch (err) {
      console.error(`Failed to load content for lesson ${lessonId}`, err);
    }
    return null;
  };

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
    if (originalLessonsRef.current.length > 0) {
      setLessons(JSON.parse(JSON.stringify(originalLessonsRef.current)));
      setHasTemporaryChanges(false);
    } else {
      fetchLessons().then(data => {
        setLessons(data);
        originalLessonsRef.current = data;
        setHasTemporaryChanges(false);
      });
    }
  };

  // Helper function to find a lesson by ID
  const findLessonById = useCallback((lessonId) => {
    return lessons.find(lesson => lesson.id === lessonId);
  }, [lessons]);

  // Helper function to find next lesson in sequence
  const findNextLesson = useCallback((currentId) => {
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
  }, [lessons]);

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
      isLoading,
      error,
      hasTemporaryChanges,
      addLesson,
      updateLesson,
      deleteLesson,
      resetLessons,
      findLessonById,
      findNextLesson,
      generateLessonCode,
      loadLesson
    }}>
      {children}
    </LessonContext.Provider>
  );
};