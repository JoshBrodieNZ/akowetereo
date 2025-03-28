import React, { createContext, useState, useCallback, useEffect, useContext } from 'react';
import { glossaryData, findTermById as findTerm, searchTerms as search } from '../data/glossary';
import { useSettings } from './settings/SettingsContext';

/**
 * GlossaryContext
 * 
 * This context provides access to grammar terminology and reference information.
 * It manages the state of the glossary sidebar, including:
 * - Opening/closing the sidebar
 * - Expanding/collapsing the sidebar
 * - Managing the active term being displayed
 * - Switching between different views (detail, list, search)
 * - Finding terms by ID
 * - Searching terms by query string
 * 
 * The context is used throughout the application to provide consistent
 * access to grammar reference information and to control the glossary sidebar UI.
 */
export const GlossaryContext = createContext();

/**
 * Provider component for the GlossaryContext
 * 
 * Manages state and provides methods for interacting with the grammar glossary.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components that will have access to this context
 */
export const GlossaryProvider = ({ children }) => {
  const { settings } = useSettings();
  
  // Controls whether the glossary sidebar is visible
  const [isOpen, setIsOpen] = useState(false);
  
  // Controls whether the sidebar is in narrow or expanded layout
  const [isExpanded, setIsExpanded] = useState(false);
  
  // The currently selected grammar term
  const [activeTerm, setActiveTerm] = useState(null);
  
  // Current view mode in the sidebar: 'detail', 'list', or 'search'
  const [sidebarView, setSidebarView] = useState('detail');
  
  /**
   * Find a grammar term by its unique identifier
   * Uses memoization for performance optimization
   * 
   * @param {string} id - The unique identifier of the term to find
   * @returns {Object|null} The found term object or null if not found
   */
  const findTermById = useCallback((id) => {
    return findTerm(id);
  }, []);
  
  /**
   * Opens the glossary sidebar and displays a specific term
   * Used throughout the application when users click on glossary term links
   * 
   * @param {string} termId - The ID of the term to display
   */
  const openGlossary = useCallback((termId) => {
    const term = findTermById(termId);
    if (term) {
      setActiveTerm(term);
      setSidebarView('detail'); // Always show detail view when opening a specific term
      setIsOpen(true);
      
      // Auto-expand sidebar if setting is enabled
      if (settings.autoExpandSidebar) {
        setIsExpanded(true);
      }
    }
  }, [findTermById, settings.autoExpandSidebar]);
  
  /**
   * Closes the glossary sidebar
   * Also resets the expanded state to ensure consistent behavior on next open
   */
  const closeGlossary = useCallback(() => {
    setIsOpen(false);
    setIsExpanded(false); // Reset expanded state when closing
  }, []);
  
  /**
   * Toggles between narrow and expanded sidebar views
   * The expanded view shows more content and details
   */
  const toggleExpanded = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);
  
  /**
   * Searches glossary terms by a query string
   * This enables the search functionality in the glossary sidebar
   * 
   * @param {string} query - The search term to look for
   * @returns {Array} Array of matching term objects, sorted by relevance
   */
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