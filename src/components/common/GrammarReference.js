import React, { useState, useEffect } from 'react';
import { glossaryData, getChildTerms, getTermsByHierarchyLevel, getAllDescendants } from '../../data/glossary'; // Updated import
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
  
  // Organize terms by hierarchy levels
  const organizeTermsByHierarchy = (terms) => {
    // Group terms by their hierarchy level
    const termsByLevel = {};
    terms.forEach(term => {
      const level = term.hierarchyLevel || 0;
      if (!termsByLevel[level]) {
        termsByLevel[level] = [];
      }
      termsByLevel[level].push(term);
    });
    
    // Get top-level terms (level 1)
    const topLevelTerms = termsByLevel[1] || [];
    
    // Get mid-level terms (level 2)
    const midLevelTerms = termsByLevel[2] || [];
    
    // Get leaf terms (level 3+)
    const leafTerms = Object.keys(termsByLevel)
      .filter(level => level >= 3)
      .flatMap(level => termsByLevel[level]);
    
    // Get standalone terms (level 0 or no level specified)
    const standaloneTerms = termsByLevel[0] || [];
    
    // Create a map of parent IDs to their child terms
    const childTermsByParent = {};
    [...midLevelTerms, ...leafTerms].forEach(childTerm => {
      if (!childTerm.parentTerm) return;
      
      const parentId = childTerm.parentTerm;
      if (!childTermsByParent[parentId]) {
        childTermsByParent[parentId] = [];
      }
      childTermsByParent[parentId].push(childTerm);
    });
    
    return {
      topLevelTerms,
      midLevelTerms,
      leafTerms,
      childTermsByParent,
      standaloneTerms
    };
  };
  
  // Organize the filtered terms
  const { topLevelTerms, midLevelTerms, childTermsByParent, standaloneTerms } = organizeTermsByHierarchy(filteredTerms);
  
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
          {/* Top-level hierarchy terms */}
          {topLevelTerms.map((topLevelTerm) => (
            <div key={topLevelTerm.id} className="term-category-section top-level-category">
              <div 
                className="parent-term-header top-level-header"
                onClick={() => handleOpenGlossary(topLevelTerm.id)}
              >
                <h3>{topLevelTerm.term} ({topLevelTerm.maoriTerm})</h3>
                <p>{topLevelTerm.shortDefinition}</p>
                <button className="view-term-btn">View Term</button>
              </div>
              
              {/* Mid-level (Level 2) children */}
              {(childTermsByParent[topLevelTerm.id] || []).map((midLevelTerm) => (
                <div key={midLevelTerm.id} className="term-category-section mid-level-category">
                  <div 
                    className="parent-term-header mid-level-header"
                    onClick={() => handleOpenGlossary(midLevelTerm.id)}
                  >
                    <div className="mid-level-breadcrumb">
                      <span className="breadcrumb-parent">{topLevelTerm.term}</span>
                      <span className="breadcrumb-separator">›</span>
                    </div>
                    <h4>{midLevelTerm.term} ({midLevelTerm.maoriTerm})</h4>
                    <p>{midLevelTerm.shortDefinition}</p>
                    <button className="view-term-btn mid-level-btn">View Term</button>
                  </div>
                  
                  {/* Leaf-level (Level 3) children */}
                  <div className="grammar-reference-grid child-terms-grid">
                    {(childTermsByParent[midLevelTerm.id] || []).map((leafTerm) => (
                      <div key={leafTerm.id} className="grammar-reference-card card child-term-card" onClick={() => handleOpenGlossary(leafTerm.id)}>
                        <div className="leaf-level-breadcrumb">
                          <span className="breadcrumb-parent">{midLevelTerm.term}</span>
                          <span className="breadcrumb-separator">›</span>
                        </div>
                        <h5>{leafTerm.term}</h5>
                        <p className="maori-term">{leafTerm.maoriTerm}</p>
                        <p className="term-definition">{leafTerm.shortDefinition}</p>
                        <button className="read-more-btn">Read More</button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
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