import React, { useState, useEffect } from 'react';
import { glossaryData } from '../../data/glossary'; // Updated import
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
  
  // Alphabetically sort the filtered terms
  const sortedTerms = [...filteredTerms].sort((a, b) => a.term.localeCompare(b.term));
  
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
        <div className="grammar-reference-grid">
          {sortedTerms.map((term) => (
            <div key={term.id} className="grammar-reference-card card" onClick={() => handleOpenGlossary(term.id)}>
              <h3>{term.term}</h3>
              <p className="maori-term">{term.maoriTerm}</p>
              <p className="term-definition">{term.shortDefinition}</p>
              <button className="read-more-btn">Read More</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GrammarReference;