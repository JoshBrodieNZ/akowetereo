import { useContext } from 'react';
import { GlossaryContext } from '../contexts/GlossaryContext';

/**
 * Custom hook that provides access to glossary functions and state
 */
const useGlossary = () => {
  const context = useContext(GlossaryContext);
  
  if (!context) {
    throw new Error('useGlossary must be used within a GlossaryProvider');
  }
  
  return context;
};

export default useGlossary;