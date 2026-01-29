import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchGlossaryTerms } from '../data/glossary';

/**
 * GrammarTermsContext
 * 
 * This context provides access to grammar terms with support for temporary changes.
 * It handles state management for grammar term editing, including:
 * - Local state caching for grammar terms
 * - Tracking whether temporary changes have been made
 * - CRUD operations for grammar terms
 * - Reset functionality to restore original data
 * - Code generation utilities for exporting edited content
 */
const GrammarTermsContext = createContext();

export default GrammarTermsContext;

export const useGrammarTerms = () => useContext(GrammarTermsContext);

export const GrammarTermsProvider = ({ children }) => {
  // Initialize with empty array
  const [terms, setTerms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Store original data for reset functionality
  const originalTermsRef = useRef([]);

  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch terms on mount
  useEffect(() => {
    let mounted = true;

    const loadTerms = async () => {
      try {
        setIsLoading(true);
        const data = await fetchGlossaryTerms();

        if (mounted) {
          setTerms(data);
          originalTermsRef.current = JSON.parse(JSON.stringify(data)); // Deep copy to prevent ref mutation
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error("Failed to load grammar terms:", err);
          setError(err);
          setIsLoading(false);
        }
      }
    };

    loadTerms();

    return () => {
      mounted = false;
    };
  }, []);

  // CRUD operations for grammar terms
  const addTerm = (newTerm) => {
    setTerms(prev => [...prev, newTerm]);
    setHasTemporaryChanges(true);
  };

  const updateTerm = (updatedTerm) => {
    setTerms(prev =>
      prev.map(term => term.id === updatedTerm.id ? updatedTerm : term)
    );
    setHasTemporaryChanges(true);
  };

  const deleteTerm = (termId) => {
    setTerms(prev => prev.filter(term => term.id !== termId));
    setHasTemporaryChanges(true);
  };

  // Reset to original data
  const resetTerms = () => {
    if (originalTermsRef.current.length > 0) {
      // Restore from cache
      setTerms(JSON.parse(JSON.stringify(originalTermsRef.current)));
      setHasTemporaryChanges(false);
    } else {
      // Fallback if cache empty (shouldn't happen if loaded)
      fetchGlossaryTerms().then(data => {
        setTerms(data);
        originalTermsRef.current = data;
        setHasTemporaryChanges(false);
      });
    }
  };

  // Helper function to find a term by ID
  const findTermById = (termId) => {
    return terms.find(term => term.id === termId);
  };

  // Helper function to search terms
  const searchTerms = (query) => {
    if (!query || query.trim() === '') return [];

    query = query.toLowerCase().trim();

    return terms.filter(term => {
      // Safety check: ensure all properties exist before calling toLowerCase()
      const termText = term.term ? term.term.toLowerCase() : '';
      const maoriTermText = term.maoriTerm ? term.maoriTerm.toLowerCase() : '';
      const shortDefText = term.shortDefinition ? term.shortDefinition.toLowerCase() : '';
      const longDefText = term.longDefinition ? term.longDefinition.toLowerCase() : '';

      return (
        termText.includes(query) ||
        maoriTermText.includes(query) ||
        shortDefText.includes(query) ||
        longDefText.includes(query)
      );
    });
  };

  // Code generation utility
  const generateTermCode = (term) => {
    if (!term) return '';

    let code = `// Grammar Term: ${term.term}\n`;
    code += `export default ${JSON.stringify(term, null, 2)};`;

    // For better formatting, replace double quotes with single quotes where appropriate
    code = code.replace(/"(\w+)":/g, '$1:');

    return code;
  };

  return (
    <GrammarTermsContext.Provider value={{
      terms,
      isLoading,
      error,
      hasTemporaryChanges,
      addTerm,
      updateTerm,
      deleteTerm,
      resetTerms,
      findTermById,
      searchTerms,
      generateTermCode
    }}>
      {children}
    </GrammarTermsContext.Provider>
  );
};