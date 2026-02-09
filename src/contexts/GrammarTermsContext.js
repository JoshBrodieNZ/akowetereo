import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchGlossaryData } from '../data/glossary';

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
  const [hierarchy, setHierarchy] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Store original data for reset functionality
  const originalTermsRef = useRef([]);

  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch terms and hierarchy on mount
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setIsLoading(true);
        // Use the new combined fetch function
        const { terms: termsData, hierarchy: hierarchyData } = await fetchGlossaryData();

        if (mounted) {
          setTerms(termsData);
          setHierarchy(hierarchyData);
          originalTermsRef.current = JSON.parse(JSON.stringify(termsData)); // Deep copy to prevent ref mutation
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error("Failed to load grammar data:", err);
          setError(err);
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  // CRUD operations for grammar terms
  const addTerm = (newTerm) => {
    setTerms(prev => [...prev, newTerm]);
    setHasTemporaryChanges(true);
  };

  const updateTerm = (updatedTerm, originalId = null) => {
    // If originalId is provided, look for that. Otherwise assume ID hasn't changed.
    const searchId = originalId || updatedTerm.id;
    
    setTerms(prev =>
      prev.map(term => term.id === searchId ? updatedTerm : term)
    );
    
    // If the ID changed, we also need to update the hierarchy to reference the new ID
    if (originalId && originalId !== updatedTerm.id) {
       setHierarchy(prevHierarchy => {
         const newHierarchy = { ...prevHierarchy };
         let hierarchyChanged = false;
         
         // 1. Update keys (if the term is a parent)
         if (newHierarchy[originalId]) {
           newHierarchy[updatedTerm.id] = newHierarchy[originalId];
           delete newHierarchy[originalId];
           hierarchyChanged = true;
         }
         
         // 2. Update values (if the term is a child)
         for (const parentId in newHierarchy) {
           if (newHierarchy[parentId].includes(originalId)) {
             newHierarchy[parentId] = newHierarchy[parentId].map(id => 
               id === originalId ? updatedTerm.id : id
             );
             hierarchyChanged = true;
           }
         }
         
         return hierarchyChanged ? newHierarchy : prevHierarchy;
       });
    }

    setHasTemporaryChanges(true);
  };

  const deleteTerm = (termId) => {
    setTerms(prev => prev.filter(term => term.id !== termId));
    setHasTemporaryChanges(true);
  };

  const updateHierarchy = (newHierarchy) => {
    setHierarchy(newHierarchy);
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
      fetchGlossaryData().then(({ terms: data }) => {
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
      hierarchy,
      isLoading,
      error,
      hasTemporaryChanges,
      addTerm,
      updateTerm,
      updateHierarchy,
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