import React, { createContext, useState, useCallback } from 'react';
import { glossaryData, findTermById as findTerm, searchTerms as search } from '../data/glossary'; // Updated import

export const GlossaryContext = createContext();

export const GlossaryProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTerm, setActiveTerm] = useState(null);
  const [sidebarView, setSidebarView] = useState('detail'); // Track current view: 'detail', 'list', or 'search'
  
  // Find a term by its ID using the utility function
  const findTermById = useCallback((id) => {
    return findTerm(id);
  }, []);
  
  // Open the glossary with a specific term
  const openGlossary = useCallback((termId) => {
    const term = findTermById(termId);
    if (term) {
      setActiveTerm(term);
      setSidebarView('detail'); // Always show detail view when opening a specific term
      setIsOpen(true);
    }
  }, [findTermById]);
  
  // Close the glossary
  const closeGlossary = useCallback(() => {
    setIsOpen(false);
    setIsExpanded(false); // Reset expanded state when closing
  }, []);
  
  // Toggle expanded state
  const toggleExpanded = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);
  
  // Search terms by query using the utility function
  const searchTerms = useCallback((query) => {
    return search(query);
  }, []);
  
  return (
    <GlossaryContext.Provider value={{
      isOpen,
      isExpanded,
      activeTerm,
      glossaryData,
      sidebarView,
      setSidebarView,
      openGlossary,
      closeGlossary,
      toggleExpanded,
      setActiveTerm,
      findTermById,
      searchTerms
    }}>
      {children}
    </GlossaryContext.Provider>
  );
};