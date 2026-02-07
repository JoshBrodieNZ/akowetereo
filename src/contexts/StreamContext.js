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
    const fetchStreams = async () => {
      try {
        setIsLoading(true);
        // Quick fetch for version - duplicated logic or import? Imported logic would be better but let's keep it simple and consistent with index.js for now
        // Actually, let's just use a timestamp for streams.json in this context to be safe as it's the entry point
        const versionRes = await fetch(`/data/version.json?t=${Date.now()}`);
        let version = Date.now();
        if (versionRes.ok) {
             const vData = await versionRes.json();
             version = vData.version;
        }
        
        const response = await fetch(`/data/streams.json?v=${version}`);
        if (response.ok) {
          const data = await response.json();
          setStreams(data);
        } else {
          console.error("Failed to fetch streams.json");
          // Fallback could go here if we wanted to keep the JS file as backup
        }
      } catch (error) {
        console.error("Error loading streams:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStreams();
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
      const response = await fetch('/data/streams.json');
      if (response.ok) {
        const data = await response.json();
        setStreams(data);
        setHasTemporaryChanges(false);
      }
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