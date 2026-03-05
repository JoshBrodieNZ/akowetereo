import { fetchStreams } from '../data/streams';
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { ProgressContext } from './ProgressContext';

/**
 * StreamContext
 * 
 * This context provides access to the new Stream entity, which is a collection of modules.
 * It handles:
 * - Loading streams from streams.json
 * - Providing access to the active stream based on progress context
 */
const StreamContext = createContext();

export default StreamContext;

export const useStreams = () => useContext(StreamContext);

export const StreamProvider = ({ children }) => {
  const { progress, selectStream } = useContext(ProgressContext);
  const [streams, setStreams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Track if temporary changes have been made (for debug tools)
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Load streams on mount
  useEffect(() => {
    let mounted = true;
    const loadStreams = async () => {
      try {
        setIsLoading(true);
        const data = await fetchStreams();
        if (mounted) {
          setStreams(data);
        }
      } catch (error) {
        console.error("Error loading streams:", error);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    loadStreams();
    return () => { mounted = false; };
  }, []);

  // Handle stream selection
  const activeStreamId = progress.activeStreamId;
  const activeStream = useMemo(() => 
    streams.find(s => s.id === activeStreamId),
    [streams, activeStreamId]
  );

  // Debug operations for streams
  const updateStream = (updatedStream) => {
    setStreams(prev => 
      prev.map(stream => stream.id === updatedStream.id ? updatedStream : stream)
    );
    setHasTemporaryChanges(true);
  };

  const resetStreams = async () => {
    try {
      const data = await fetchStreams(true);
      setStreams(data);
      setHasTemporaryChanges(false);
    } catch (error) {
      console.error("Error resetting streams:", error);
    }
  };

  const contextValue = useMemo(() => ({
    streams,
    activeStream,
    activeStreamId,
    selectStream,
    isLoading,
    hasTemporaryChanges,
    updateStream,
    resetStreams
  }), [streams, activeStream, activeStreamId, selectStream, isLoading, hasTemporaryChanges]);

  return (
    <StreamContext.Provider value={contextValue}>
      {children}
    </StreamContext.Provider>
  );
};
