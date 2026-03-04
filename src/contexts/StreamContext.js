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

  const activeStreamId = progress.activeStreamId;
  const activeStream = useMemo(() => 
    streams.find(s => s.id === activeStreamId),
    [streams, activeStreamId]
  );

  const contextValue = useMemo(() => ({
    streams,
    activeStream,
    activeStreamId,
    selectStream,
    isLoading
  }), [streams, activeStream, activeStreamId, selectStream, isLoading]);

  return (
    <StreamContext.Provider value={contextValue}>
      {children}
    </StreamContext.Provider>
  );
};
