import React, { createContext, useContext, useState } from 'react';
import { lessonStreams } from '../data/lessons/streams';
import { formatObjectToJsCode } from '../utils/debug/codeFormatter';

/**
 * StreamContext
 * 
 * This context provides access to stream data with support for temporary changes.
 * It handles state management for stream editing, including:
 * - Local state caching for streams
 * - Tracking whether temporary changes have been made
 * - CRUD operations for streams
 * - Reset functionality to restore original data
 * - Code generation utilities for exporting edited content
 */
const StreamContext = createContext();

export default StreamContext;

export const useStreams = () => useContext(StreamContext);

export const StreamProvider = ({ children }) => {
  // Initialize with the original data from stream files
  const [streams, setStreams] = useState(lessonStreams);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // CRUD operations for streams
  const addStream = (newStream) => {
    setStreams(prev => [...prev, newStream]);
    setHasTemporaryChanges(true);
  };

  const updateStream = (updatedStream) => {
    setStreams(prev => 
      prev.map(stream => stream.id === updatedStream.id ? updatedStream : stream)
    );
    setHasTemporaryChanges(true);
  };

  const deleteStream = (streamId) => {
    setStreams(prev => prev.filter(stream => stream.id !== streamId));
    setHasTemporaryChanges(true);
  };

  // Reset to original data
  const resetStreams = () => {
    setStreams(lessonStreams);
    setHasTemporaryChanges(false);
  };

  // Helper function to find a stream by ID
  const findStreamById = (streamId) => {
    return streams.find(stream => stream.id === streamId);
  };

  // Helper function to find a stream by lesson ID
  const findStreamByLessonId = (lessonId) => {
    return streams.find(stream => stream.lessons.includes(lessonId));
  };

  // Generate code for streams
  const generateStreamsCode = () => {
    // Export text - this will be the full file content
    return `/**
 * Lesson Streams
 * 
 * This file defines the lesson streams that group lessons into logical progression paths.
 * Each stream has its own set of lessons and a wrap-up content.
 */

/**
 * Lesson stream structure
 * @typedef {Object} LessonStream
 * @property {string} id - Unique identifier for the stream
 * @property {string} title - Display title of the stream
 * @property {string} description - Short description of the stream's content
 * @property {number} level - Level indicator (1=beginner, 2=intermediate, etc.)
 * @property {string[]} lessons - Array of lesson IDs included in this stream
 * @property {Object} wrapUpContent - Content for the stream's wrap-up page
 * @property {string} wrapUpContent.title - Title of the wrap-up page
 * @property {string} wrapUpContent.summary - Summary text of what was learned
 * @property {string[]} wrapUpContent.keyPoints - Key points or concepts from the stream
 * @property {string} wrapUpContent.nextSteps - Guidance on what to do next
 */

export const lessonStreams = ${formatObjectToJsCode(streams)};

/**
 * Find a stream by its ID
 * @param {string} streamId - ID of the stream to find
 * @returns {LessonStream|null} The stream object or null if not found
 */
export const findStreamById = (streamId) => {
  return lessonStreams.find(stream => stream.id === streamId) || null;
};

/**
 * Find the stream that contains a specific lesson
 * @param {string} lessonId - ID of the lesson to find
 * @returns {LessonStream|null} The stream containing the lesson or null if not found
 */
export const findStreamByLessonId = (lessonId) => {
  return lessonStreams.find(stream => stream.lessons.includes(lessonId)) || null;
};

/**
 * Find the next stream after the specified stream
 * @param {string} currentStreamId - ID of the current stream
 * @returns {LessonStream|null} The next stream or null if there is none
 */
export const findNextStream = (currentStreamId) => {
  const currentIndex = lessonStreams.findIndex(stream => stream.id === currentStreamId);
  if (currentIndex === -1 || currentIndex === lessonStreams.length - 1) return null;
  
  return lessonStreams[currentIndex + 1];
};

/**
 * Get all available streams
 * @returns {LessonStream[]} Array of all stream objects
 */
export const getAllStreams = () => {
  return [...lessonStreams];
};

/**
 * Calculate the completion percentage for a stream
 * @param {string} streamId - ID of the stream
 * @param {string[]} completedLessons - Array of completed lesson IDs
 * @returns {number} Percentage of completion (0-100)
 */
export const calculateStreamCompletion = (streamId, completedLessons) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return 0;
  
  const completedInStream = stream.lessons.filter(lessonId => 
    completedLessons.includes(lessonId)
  ).length;
  
  return Math.round((completedInStream / stream.lessons.length) * 100);
};

/**
 * Check if a stream is fully completed
 * @param {string} streamId - ID of the stream
 * @param {string[]} completedLessons - Array of completed lesson IDs
 * @returns {boolean} True if all lessons in the stream are completed
 */
export const isStreamCompleted = (streamId, completedLessons) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return false;
  
  return stream.lessons.every(lessonId => completedLessons.includes(lessonId));
};`;
  };

  return (
    <StreamContext.Provider value={{
      streams,
      hasTemporaryChanges,
      addStream,
      updateStream,
      deleteStream,
      resetStreams,
      findStreamById,
      findStreamByLessonId,
      generateStreamsCode
    }}>
      {children}
    </StreamContext.Provider>
  );
};