import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import { useResources } from './ResourcesContext';

const CitationContext = createContext();

export const CitationProvider = ({ children }) => {
  const { resources } = useResources();
  const citationsRef = useRef([]);
  const [citationCount, setCitationCount] = useState(0);
  
  // Function to reset citations (called when navigating to a new page)
  const resetCitations = useCallback(() => {
    citationsRef.current = [];
    setCitationCount(0);
  }, []);
  
  // Function to register a citation and get its number
  const registerCitation = useCallback((pageNumber, resourceIdOrAlias) => {
    console.log('registerCitation called with:', { pageNumber, resourceIdOrAlias });
    console.log('Available resources:', resources.map(r => ({ id: r.id, alias: r.alias })));
    
    // Find resource by ID or alias
    const resource = resources.find(r => 
      r.id === resourceIdOrAlias || r.alias === resourceIdOrAlias
    );
    
    console.log('Found resource:', resource);
    
    // Get the actual resource ID (in case an alias was used)
    const resourceId = resource?.id || resourceIdOrAlias;
    
    // Check if this exact citation already exists
    const existingIndex = citationsRef.current.findIndex(
      c => c.resourceId === resourceId && c.pageNumber === pageNumber
    );
    
    if (existingIndex !== -1) {
      return existingIndex + 1; // Return existing citation number (1-indexed)
    }
    
    // Add new citation
    const newCitation = { pageNumber, resourceId, resource };
    citationsRef.current.push(newCitation);
    const citationNumber = citationsRef.current.length;
    
    console.log('Registered citation:', newCitation);
    
    // Trigger re-render to show footnotes
    setCitationCount(citationNumber);
    
    return citationNumber;
  }, [resources]);
  
  // Get all citations
  const getCitations = useCallback(() => {
    return citationsRef.current;
  }, []);
  
  return (
    <CitationContext.Provider value={{ registerCitation, getCitations, resetCitations, citationCount }}>
      {children}
    </CitationContext.Provider>
  );
};

export const useCitations = () => {
  const context = useContext(CitationContext);
  if (!context) {
    throw new Error('useCitations must be used within a CitationProvider');
  }
  return context;
};

export default CitationContext;
