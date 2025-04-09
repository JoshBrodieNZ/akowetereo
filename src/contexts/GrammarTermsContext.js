import React, { createContext, useContext, useState } from 'react';
import { glossaryData, findTermById as findOriginalTermById } from '../data/glossary';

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
  // Initialize with the original data from glossary files
  const [terms, setTerms] = useState(glossaryData);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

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
    setTerms(glossaryData);
    setHasTemporaryChanges(false);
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