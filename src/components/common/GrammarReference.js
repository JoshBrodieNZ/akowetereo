import React, { useState, useEffect } from 'react';
import { glossaryData, getChildTerms, getTermsByHierarchyLevel, getAllDescendants, findTermById } from '../../data/glossary'; // Updated import
import useGlossary from '../../hooks/useGlossary';
import './GrammarReference.css';

const GrammarReference = () => {
  const { openGlossary, isOpen, isExpanded } = useGlossary();
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedSections, setCollapsedSections] = useState({});
  const [allExpanded, setAllExpanded] = useState(true);
  
  // Import the searchTerms function from glossary context
  const { searchTerms } = useGlossary();
  
  // Use the improved search function that handles nested terms properly
  const filteredTerms = searchQuery
    ? searchTerms(searchQuery)
    : glossaryData;
  
  // Organize terms by hierarchy levels OR flat list when searching
  const organizeTerms = (terms, isSearching) => {
    // If we're searching, return a flat list that preserves the priority order from the search function
    // (The search function already prioritizes name matches over content matches)
    if (isSearching) {
      return {
        flatResults: terms, // Keep original order from searchTerms() which prioritizes name matches
        isFlat: true
      };
    }
    
    // Otherwise, use hierarchy organization for normal browsing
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
    
    // Get level 3 terms 
    const level3Terms = termsByLevel[3] || [];
    
    // Get level 4 terms 
    const level4Terms = termsByLevel[4] || [];
    
    // Get other leaf terms (level 5+)
    const otherLeafTerms = Object.keys(termsByLevel)
      .filter(level => level >= 5)
      .flatMap(level => termsByLevel[level]);
    
    // Get standalone terms (level 0 or no level specified)
    const standaloneTerms = termsByLevel[0] || [];
    
    // Create a map of parent IDs to their child terms
    const childTermsByParent = {};
    [...midLevelTerms, ...level3Terms, ...level4Terms, ...otherLeafTerms].forEach(childTerm => {
      if (!childTerm.parentTerm) return;
      
      const parentId = childTerm.parentTerm;
      if (!childTermsByParent[parentId]) {
        childTermsByParent[parentId] = [];
      }
      childTermsByParent[parentId].push(childTerm);
    });
    
    // Create a map of level 3 parents to their level 4 children
    const level4ByLevel3Parent = {};
    level4Terms.forEach(level4Term => {
      if (!level4Term.parentTerm) return;
      const parentId = level4Term.parentTerm;
      // Make sure parent is a level 3 term
      const parentTerm = findTermById(parentId);
      if (parentTerm && parentTerm.hierarchyLevel === 3) {
        if (!level4ByLevel3Parent[parentId]) {
          level4ByLevel3Parent[parentId] = [];
        }
        level4ByLevel3Parent[parentId].push(level4Term);
      }
    });
    
    return {
      topLevelTerms,
      midLevelTerms,
      level3Terms,
      level4Terms,
      childTermsByParent,
      level4ByLevel3Parent,
      standaloneTerms,
      isFlat: false
    };
  };
  
  // Organize the filtered terms - use flat list when searching
  const isSearching = searchQuery.trim() !== '';
  const organizedTerms = organizeTerms(filteredTerms, isSearching);
  
  // For normal browsing, extract hierarchy components
  const { topLevelTerms, midLevelTerms, childTermsByParent, level4ByLevel3Parent, standaloneTerms, flatResults, isFlat } = organizedTerms;
  
  // Alphabetically sort the standalone terms for normal browsing
  const sortedStandaloneTerms = !isFlat && standaloneTerms ? 
    [...standaloneTerms].sort((a, b) => a.term.localeCompare(b.term)) : [];
  
  const handleOpenGlossary = (termId, event) => {
    // If event exists, prevent propagation to avoid toggling collapse state
    if (event) {
      event.stopPropagation();
    }
    openGlossary(termId);
  };

  const toggleSection = (sectionId, event) => {
    if (event) {
      event.stopPropagation();
    }
    setCollapsedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const toggleAllSections = () => {
    // Don't do anything if we're in search mode with flat results
    if (isFlat) {
      return;
    }
    
    const newExpandedState = !allExpanded;
    setAllExpanded(newExpandedState);
    
    // Get all top-level section IDs
    const topLevelIds = topLevelTerms ? topLevelTerms.map(term => term.id) : [];
    const midLevelIds = midLevelTerms ? midLevelTerms.map(term => term.id) : [];
    
    // Create a new collapsed sections object
    const newCollapsedSections = {};
    
    // Set all sections to collapsed (!newExpandedState)
    [...topLevelIds, ...midLevelIds].forEach(id => {
      newCollapsedSections[id] = !newExpandedState;
    });
    
    setCollapsedSections(newCollapsedSections);
  };
  
  // Component render
  
  return (
    <div className={`grammar-reference-page ${isOpen && isExpanded ? 'with-expanded-sidebar' : ''}`}>
      <h2>Grammar Reference</h2>
      <p className="grammar-reference-intro">
        Browse the grammar reference to learn more about te reo Māori grammar concepts. 
        Click on any term to open a detailed explanation.
      </p>
      
      {/* Only show toggle button when not in search mode */}
      {!isSearching && (
        <div className="grammar-controls">
          <button 
            className="toggle-all-btn"
            onClick={toggleAllSections}
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>
      )}
      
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
      ) : isFlat ? (
        /* Flat grid for search results */
        <div className="grammar-reference-container">
          <h3 className="search-results-heading">Search Results for "{searchQuery}"</h3>
          <div className="grammar-reference-grid search-results-grid">
            {flatResults.map((term) => (
              <div 
                key={term.id} 
                className={`grammar-reference-card card search-result-card ${term.validated !== true ? 'unvalidated-term' : ''}`}
                onClick={() => handleOpenGlossary(term.id)}
              >
                {term.validated !== true && (
                  <div className="unvalidated-label">Placeholder</div>
                )}
                <h4>{term.term}</h4>
                <p className="maori-term">{term.maoriTerm}</p>
                {term.parentTerm && (
                  <div className="parent-term-info">
                    <span>{findTermById(term.parentTerm)?.term || ''}</span>
                  </div>
                )}
                <p className="term-definition">{term.shortDefinition}</p>
                <button className="read-more-btn">Read More</button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Hierarchical structure for normal browsing */
        <div className="grammar-reference-container">
          {/* Top-level hierarchy terms */}
          {topLevelTerms.map((topLevelTerm) => (
            <div key={topLevelTerm.id} className="term-category-section top-level-category">
              <div 
                className="parent-term-header top-level-header"
                onClick={() => toggleSection(topLevelTerm.id)}
              >
                <div className="header-content">
                  <h3>{topLevelTerm.term} ({topLevelTerm.maoriTerm})</h3>
                  <p>{topLevelTerm.shortDefinition}</p>
                  {topLevelTerm.validated !== true && <div className="unvalidated-label">Placeholder</div>}
                </div>
                <div className="header-controls">
                  <button 
                    className="collapse-toggle-btn"
                    onClick={(e) => toggleSection(topLevelTerm.id, e)}
                    aria-label={collapsedSections[topLevelTerm.id] ? 'Expand section' : 'Collapse section'}
                  >
                    {collapsedSections[topLevelTerm.id] ? '+' : '-'}
                  </button>
                  <button 
                    className="view-term-btn"
                    onClick={(e) => handleOpenGlossary(topLevelTerm.id, e)}
                  >
                    View Term
                  </button>
                </div>
              </div>
              
              <div className={`category-content ${collapsedSections[topLevelTerm.id] ? 'collapsed' : ''}` }>
              
              {/* Mid-level (Level 2) children */}
              {(childTermsByParent[topLevelTerm.id] || []).map((midLevelTerm) => (
                <div key={midLevelTerm.id} className="term-category-section mid-level-category">
                  <div 
                    className="parent-term-header mid-level-header"
                    onClick={() => toggleSection(midLevelTerm.id)}
                  >
                    <div className="header-content">
                      <div className="mid-level-breadcrumb">
                        <span className="breadcrumb-parent">{topLevelTerm.term}</span>
                        <span className="breadcrumb-separator">›</span>
                      </div>
                      <h4>{midLevelTerm.term} ({midLevelTerm.maoriTerm})</h4>
                      <p>{midLevelTerm.shortDefinition}</p>
                      {midLevelTerm.validated !== true && <div className="unvalidated-label">Placeholder</div>}
                    </div>
                    <div className="header-controls">
                      <button 
                        className="collapse-toggle-btn mid-level-toggle"
                        onClick={(e) => toggleSection(midLevelTerm.id, e)}
                        aria-label={collapsedSections[midLevelTerm.id] ? 'Expand section' : 'Collapse section'}
                      >
                        {collapsedSections[midLevelTerm.id] ? '+' : '-'}
                      </button>
                      <button 
                        className="view-term-btn mid-level-btn"
                        onClick={(e) => handleOpenGlossary(midLevelTerm.id, e)}
                      >
                        View Term
                      </button>
                    </div>
                  </div>
                  
                  <div className={`category-content ${collapsedSections[midLevelTerm.id] ? 'collapsed' : ''}` }>
                  
                  {/* Leaf-level (Level 3) children */}
                  <div className="grammar-reference-grid child-terms-grid">
                    {(childTermsByParent[midLevelTerm.id] || []).map((leafTerm) => {
                      // Get level 4 children for this level 3 term
                      const level4Children = level4ByLevel3Parent[leafTerm.id] || [];
                      const hasLevel4Children = level4Children.length > 0;
                      
                      return (
                        <div 
                          key={leafTerm.id} 
                          className={`grammar-reference-card card child-term-card ${leafTerm.validated !== true ? 'unvalidated-term' : ''} ${hasLevel4Children ? 'has-level4-children' : ''}`} 
                          onClick={() => handleOpenGlossary(leafTerm.id)}
                        >
                          {leafTerm.validated !== true && (
                            <div className="unvalidated-label">Placeholder</div>
                          )}
                          <div className="leaf-level-breadcrumb">
                            <span className="breadcrumb-parent">{midLevelTerm.term}</span>
                            <span className="breadcrumb-separator">›</span>
                          </div>
                          <h5>{leafTerm.term}</h5>
                          <p className="maori-term">{leafTerm.maoriTerm}</p>
                          <p className="term-definition">{leafTerm.shortDefinition}</p>
                          
                          {/* Render level 4 children if there are any */}
                          {hasLevel4Children && (
                            <div className="level4-children-container">
                              <div className="level4-children-label">Includes:</div>
                              <div className="level4-children-list">
                                {level4Children.map((level4Term, index) => (
                                  <span 
                                    key={level4Term.id} 
                                    className="level4-child-term"
                                    onClick={(e) => {
                                      e.stopPropagation(); // Prevent triggering parent's onClick
                                      handleOpenGlossary(level4Term.id);
                                    }}
                                  >
                                    {level4Term.term}
                                    {index < level4Children.length - 1 && <span className="level4-separator" key={`sep-${level4Term.id}`}>•</span>}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <button className="read-more-btn">Read More</button>
                        </div>
                      );
                    })}
                  </div>
                  </div> {/* Close mid-level category-content */}
                </div>
              ))}
              </div> {/* Close top-level category-content */}
            </div>
          ))}
          
          {/* Standalone terms */}
          {sortedStandaloneTerms.length > 0 && (
            <div className="term-category-section">
              <h3 className="standalone-terms-header">Other Grammar Terms</h3>
              <div className="grammar-reference-grid">
                {sortedStandaloneTerms.map((term) => (
                  <div 
                    key={term.id} 
                    className={`grammar-reference-card card ${term.validated !== true ? 'unvalidated-term' : ''}`} 
                    onClick={() => handleOpenGlossary(term.id)}
                  >
                    {term.validated !== true && (
                      <div className="unvalidated-label">Placeholder</div>
                    )}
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