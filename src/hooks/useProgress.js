import { useContext } from 'react';
import { ProgressContext } from '../contexts/ProgressContext';

/**
 * Custom hook to access the ProgressContext
 * This provides a simpler way to use the progress context functionality
 * without having to import useContext and ProgressContext separately
 * 
 * @returns {Object} Progress context object with all methods and state
 */
export const useProgress = () => {
  return useContext(ProgressContext);
};

export default useProgress;