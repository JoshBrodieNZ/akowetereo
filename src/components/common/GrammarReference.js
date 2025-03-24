import React, { useState, useEffect } from 'react';
import { glossaryData, getChildTerms } from '../../data/glossary'; // Updated import
import useGlossary from '../../hooks/useGlossary';
import './GrammarReference.css';

const GrammarReference = () => {
  const { openGlossary, isOpen, isExpanded } = useGlossary();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter terms based on search query
  const filteredTerms = searchQuery
    ? glossaryData.filter(
        term =>
          term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
          term.maoriTerm.toLowerCase().includes(searchQuery.toLowerCase()) ||
          term.shortDefinition.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : glossaryData;
  
  // Organize terms by parent-child relationships
  const organizeTerms = (terms) => {
    // Find all parent terms
    const parentTerms = terms.filter(term => term.isParent);
    
    // Find all child terms that have parent references
    const childTerms = terms.filter(term => term.parentTerm);
    
    // Get all standalone terms (not parents or children)
    const standaloneTerms = terms.filter(term => !term.isParent && !term.parentTerm);
    
    // Create a map of parent IDs to their child terms
    const childTermsByParent = {};
    childTerms.forEach(childTerm => {
      const parentId = childTerm.parentTerm;
      if (!childTermsByParent[parentId]) {
        childTermsByParent[parentId] = [];
      }
      childTermsByParent[parentId].push(childTerm);
    });
    
    return {
      parentTerms,
      childTermsByParent,
      standaloneTerms
    };
  };
  
  // Organize the filtered terms
  const { parentTerms, childTermsByParent, standaloneTerms } = organizeTerms(filteredTerms);
  
  // Alphabetically sort the standalone terms
  const sortedStandaloneTerms = [...standaloneTerms].sort((a, b) => a.term.localeCompare(b.term));
  
  const handleOpenGlossary = (termId) => {
    openGlossary(termId);
  };
  
  return (
    <div className={`grammar-reference-page ${isOpen && isExpanded ? 'with-expanded-sidebar' : ''}`}>
      <h2>Grammar Reference</h2>
      <p className="grammar-reference-intro">
        Browse the grammar reference to learn more about te reo Māori grammar concepts. 
        Click on any term to open a detailed explanation.
      </p>
      
      <div className="grammar-reference-search">
        <input
          type="text"
          placeholder="Search grammar terms..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {filteredTerms.length === 0 ? (
        <p className="no-results">No terms found matching "{searchQuery}"</p>
      ) : (
        <div className="grammar-reference-container">
          {/* Parent terms with their children */}
          {parentTerms.map((parentTerm) => (
            <div key={parentTerm.id} className="term-category-section">
              <div 
                className="parent-term-header"
                onClick={() => handleOpenGlossary(parentTerm.id)}
              >
                <h3>{parentTerm.term} ({parentTerm.maoriTerm})</h3>
                <p>{parentTerm.shortDefinition}</p>
                <button className="view-term-btn">View Term</button>
              </div>
              
              {/* Child terms for this parent */}
              <div className="grammar-reference-grid child-terms-grid">
                {(childTermsByParent[parentTerm.id] || []).map((childTerm) => (
                  <div key={childTerm.id} className="grammar-reference-card card child-term-card" onClick={() => handleOpenGlossary(childTerm.id)}>
                    <h4>{childTerm.term}</h4>
                    <p className="maori-term">{childTerm.maoriTerm}</p>
                    <p className="term-definition">{childTerm.shortDefinition}</p>
                    <button className="read-more-btn">Read More</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          {/* Standalone terms */}
          {sortedStandaloneTerms.length > 0 && (
            <div className="term-category-section">
              <h3 className="standalone-terms-header">Other Grammar Terms</h3>
              <div className="grammar-reference-grid">
                {sortedStandaloneTerms.map((term) => (
                  <div key={term.id} className="grammar-reference-card card" onClick={() => handleOpenGlossary(term.id)}>
                    <h3>{term.term}</h3>
                    <p className="maori-term">{term.maoriTerm}</p>
                    <p className="term-definition">{term.shortDefinition}</p>
                    <button className="read-more-btn">Read More</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GrammarReference;