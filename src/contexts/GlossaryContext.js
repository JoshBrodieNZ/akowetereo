import React, { createContext, useState, useCallback, useRef } from 'react';
import { findTermById as findTerm } from '../data/glossary';
import { useSettings } from './settings/SettingsContext';
import { useGrammarTerms } from './GrammarTermsContext';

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
  const { terms, hierarchy, findTermById: findContextTerm, searchTerms: searchContextTerms, hasTemporaryChanges, isLoading } = useGrammarTerms();

  // Controls whether the glossary sidebar is visible
  const [isOpen, setIsOpen] = useState(false);

  // Controls whether the sidebar is in narrow or expanded layout
  const [isExpanded, setIsExpanded] = useState(false);

  // The currently selected grammar term
  const [activeTerm, setActiveTerm] = useState(null);

  // The currently targeted section within the active term
  const [activeSectionId, setActiveSectionId] = useState(null);

  // Current view mode in the sidebar: 'detail', 'list', or 'search'
  const [sidebarView, setSidebarView] = useState('detail');

  // History of visited terms for navigation
  const [history, setHistory] = useState([]);

  // Store list scroll position to persist across unmounts/navigation
  const listScrollPosRef = useRef(0);

  const getListScrollPos = useCallback(() => listScrollPosRef.current, []);
  
  const setListScrollPos = useCallback((pos) => {
    listScrollPosRef.current = pos;
  }, []);

  /**
   * Find a grammar term by its unique identifier
   * Uses the context when available, or falls back to the original data
   * 
   * @param {string} id - The unique identifier of the term to find
   * @returns {Object|null} The found term object or null if not found
   */
  const findTermById = useCallback((id) => {
    // Try to find the term in the context first (this will include any temporary changes)
    const contextTerm = findContextTerm(id);
    if (contextTerm) return contextTerm;

    // Fall back to the original data if not found in the context
    return findTerm(id);
  }, [findContextTerm]);

  /**
   * Opens the glossary sidebar and displays a specific term, optionally at a specific section
   * Used throughout the application when users click on glossary term links
   * 
   * @param {string} termId - The ID of the term to display
   * @param {string} [sectionId] - Optional ID of a section to scroll to
   */
  const openGlossary = useCallback((termId, sectionId = null) => {
    const term = findTermById(termId);
    if (term) {
      // If the sidebar is already open and we're switching to a different term or section, 
      // save the current state to history
      if (isOpen && activeTerm && (activeTerm.id !== term.id || activeSectionId !== sectionId)) {
        setHistory(prev => [...prev, { term: activeTerm, sectionId: activeSectionId }]);
      }

      setActiveTerm(term);
      setActiveSectionId(sectionId);
      setSidebarView('detail'); // Always show detail view when opening a specific term
      setIsOpen(true); // Always open the sidebar, even if it's the same term

      // Auto-expand sidebar if setting is enabled
      if (settings.autoExpandSidebar) {
        setIsExpanded(true);
      }
    }
  }, [findTermById, settings.autoExpandSidebar, activeTerm, isOpen, activeSectionId]);

  /**
   * Navigate back to the previous term/section in history
   */
  const goBack = useCallback(() => {
    setHistory(prevHistory => {
      if (prevHistory.length === 0) return prevHistory;
      
      const newHistory = [...prevHistory];
      const previousState = newHistory.pop();
      
      setActiveTerm(previousState.term);
      setActiveSectionId(previousState.sectionId);
      // Ensure we are in detail view
      setSidebarView('detail');
      return newHistory;
    });
  }, []);

  /**
   * Closes the glossary sidebar
   * Also resets the expanded state to ensure consistent behavior on next open
   */
  const closeGlossary = useCallback(() => {
    setIsOpen(false);
    setIsExpanded(false); // Reset expanded state when closing
    setHistory([]); // Clear history when closing
    setActiveSectionId(null); // Clear active section
    // Don't clear activeTerm - keep it so the same term can be reopened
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
   * Uses the context when available, or falls back to the original search
   * 
   * @param {string} query - The search term to look for
   * @returns {Array} Array of matching term objects, sorted by relevance
   */
  const searchTerms = useCallback((query) => {
    // Use the context's search function to include temporary changes
    return searchContextTerms(query);
  }, [searchContextTerms]);

  return (
    <GlossaryContext.Provider value={{
      isOpen,
      isExpanded,
      activeTerm,
      activeSectionId, // Expose active section ID
      glossaryData: terms, // Use terms from the context
      termsHierarchy: hierarchy, // Use hierarchy from context
      isLoading, // Expose loading state
      sidebarView,
      setSidebarView,
      openGlossary,
      closeGlossary,
      toggleExpanded,
      setActiveTerm,
      setActiveSectionId, // Expose setter for active section ID
      findTermById,
      searchTerms,
      hasTemporaryChanges, // Add the temporary changes flag
      getListScrollPos, // Expose scroll position getters/setters
      setListScrollPos,
      history,      // History stack
      goBack        // Back function
    }}>
      {children}
    </GlossaryContext.Provider>
  );
};