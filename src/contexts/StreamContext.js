import { fetchStreams } from '../data/streams';
import React, { createContext, useContext, useState, useEffect } from 'react';

import { formatObjectToJson } from '../utils/debug/codeFormatter';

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
  // Initialize with empty array
  const [streams, setStreams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch streams on mount
  useEffect(() => {
    const loadStreams = async () => {
      try {
        setIsLoading(true);
        const data = await fetchStreams();
        setStreams(data);
      } catch (error) {
        console.error("Error loading streams:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStreams();
  }, []);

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


  // Reset to original data (re-fetch)
  const resetStreams = async () => {
    try {
      const data = await fetchStreams(true);
      setStreams(data);
      setHasTemporaryChanges(false);
    } catch (error) {
      console.error("Error resetting streams:", error);
    }
  };

  // Helper function to find a stream by ID
  const findStreamById = (streamId) => {
    return streams.find(stream => stream.id === streamId);
  };

  // Helper function to find a stream by lesson ID
  const findStreamByLessonId = (lessonId) => {
    return streams.find(stream => stream && stream.lessons && stream.lessons.includes(lessonId));
  };

  // Generate code for streams
  const generateStreamsCode = () => {
    return formatObjectToJson(streams);
  };

  return (
    <StreamContext.Provider value={{
      streams,
      isLoading,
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