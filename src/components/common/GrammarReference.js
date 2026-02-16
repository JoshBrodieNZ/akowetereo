import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { findTermById, getHierarchyLevel, isParentTerm, getChildIds } from '../../data/glossary'; // Added missing imports
import useGlossary from '../../hooks/useGlossary';
import './GrammarReference.css';

const GrammarReference = () => {
  const { termId } = useParams();
  const navigate = useNavigate();
  const { openGlossary, closeGlossary, isOpen, activeTerm, isExpanded, glossaryData, searchTerms, hasTemporaryChanges, termsHierarchy } = useGlossary();
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedSections, setCollapsedSections] = useState({});
  const [allExpanded, setAllExpanded] = useState(true);
  
  // Track if we have successfully opened the sidebar for the current term
  // This helps distinguish between "loading state" (closed -> open) and "user action" (open -> closed)
  // Track previous state to detect changes and source of truth
  const lastTermId = useRef(termId);
  const lastActiveTermId = useRef(activeTerm?.id);
  const lastIsOpen = useRef(isOpen);

  // Unified sync effect to prevent render loops
  useEffect(() => {
    const urlChanged = termId !== lastTermId.current;
    const activeTermChanged = activeTerm?.id !== lastActiveTermId.current;
    const isOpenChanged = isOpen !== lastIsOpen.current;

    // Update refs
    lastTermId.current = termId;
    lastActiveTermId.current = activeTerm?.id;
    lastIsOpen.current = isOpen;

    // 1. URL Navigation (High Priority)
    if (urlChanged) {
        if (termId) {
            // URL has a term, sync glossary to it if needed
            if (!activeTerm || activeTerm.id !== termId || !isOpen) {
                openGlossary(termId);
            }
        } else {
            // URL has no term, close glossary if open
            if (isOpen) closeGlossary();
        }
        return;
    }

    // 2. Sidebar Interaction (User switched term in sidebar)
    if (activeTermChanged) {
        // If sidebar term changed and doesn't match URL, update URL
        if (activeTerm && activeTerm.id !== termId) {
            navigate(`/grammar/${activeTerm.id}`);
        }
        return;
    }
    
    // 3. Sidebar Closed by User
    if (isOpenChanged && !isOpen && termId) {
        // If user closed sidebar while on a term URL, go back to index
        navigate('/grammar');
        return;
    }
    
    // 4. Initial Load / Stabilization
    // If not a change event but we have a mismatch (e.g. fresh load), sync to URL
    if (termId && (!activeTerm || activeTerm.id !== termId)) {
        openGlossary(termId);
    }
  
  }, [termId, activeTerm, isOpen, navigate, openGlossary, closeGlossary]);
  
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
        isFlat: true,
        // Include an empty childTermsByParent to avoid null reference errors
        childTermsByParent: {},
        // Include other empty collections for safety
        topLevelTerms: [],
        midLevelTerms: [],
        level3Terms: [],
        level4Terms: [],
        level4ByLevel3Parent: {},
        standaloneTerms: []
      };
    }
    
    // Otherwise, use hierarchy organization for normal browsing
    // Group terms by their hierarchy level (derived from the centralized hierarchy)
    // Any term with level -1 is considered standalone (not in hierarchy)
    const termsByLevel = {};
    const standaloneTermsFromLevel = [];
    
    terms.forEach(term => {
      const level = getHierarchyLevel(term.id, termsHierarchy);
      
      // Handle standalone terms separately
      if (level === -1) {
        standaloneTermsFromLevel.push(term);
        return;
      }
      
      if (!termsByLevel[level]) {
        termsByLevel[level] = [];
      }
      termsByLevel[level].push(term);
    });
    

    // Get top-level terms (level 0 - these are the roots of our hierarchy like 'tumu', 'sentence-structure', 'punga')
    // Ensure we're only including terms that are explicitly defined as top-level in the hierarchy
    let topLevelTerms = (termsByLevel[0] || []).filter(term => {
      // Only include terms that are explicitly defined as parents in the hierarchy
      return termsHierarchy && Object.keys(termsHierarchy).includes(term.id);
    });
    
    // Sort top-level terms by the order of keys in the hierarchy object
    if (termsHierarchy) {
      const hierarchyKeys = Object.keys(termsHierarchy);
      topLevelTerms.sort((a, b) => {
        const indexA = hierarchyKeys.indexOf(a.id);
        const indexB = hierarchyKeys.indexOf(b.id);
        if (indexA !== -1 && indexB !== -1) return indexA - indexB;
        return 0;
      });
    }
    
    // Get mid-level terms (level 1 - direct children of root categories)
    const midLevelTerms = termsByLevel[1] || [];
    
    // Get level 3 terms (level 2 in our hierarchy)
    const level3Terms = termsByLevel[2] || [];
    
    // Get level 4 terms (level 3 in our hierarchy)
    const level4Terms = termsByLevel[3] || [];
    
    // Note: We previously collected other leaf terms (level 4+) here but they weren't used
    // Removing unused variable collection to resolve ESLint warning
    
    // Use the standalone terms identified during level categorization
    // These are terms that are not explicitly part of the hierarchy
    const standaloneTerms = standaloneTermsFromLevel;
    
    
    // Create a map of parent IDs to their child terms using the centralized hierarchy
    const childTermsByParent = {};
    terms.forEach(term => {
      // Check if this term is a parent in the hierarchy
      if (isParentTerm(term.id, termsHierarchy)) {
        const childTermIds = getChildIds(term.id, termsHierarchy);
        if (childTermIds.length > 0) {
          // Filter AND sort children based on the order in childTermIds
          const children = terms.filter(t => childTermIds.includes(t.id));
          children.sort((a, b) => {
             const indexA = childTermIds.indexOf(a.id);
             const indexB = childTermIds.indexOf(b.id);
             return indexA - indexB;
          });
          childTermsByParent[term.id] = children;
        }
      }
    });
    
    // Create a map of level 2 parents to their level 3 children
    const level4ByLevel3Parent = {};
    level4Terms.forEach(level4Term => {
      // Use the hierarchy structure to get the parent ID
      const parentId = Object.entries(childTermsByParent).find(([parent, children]) => 
        children.some(child => child.id === level4Term.id)
      )?.[0];
      
      if (!parentId) return;
      
      // Make sure parent is a level 2 term
      const parentLevel = getHierarchyLevel(parentId, termsHierarchy);
      if (parentLevel === 2) {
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
    // Navigate to the URL, let the useEffect handle opening the glossary
    navigate(`/grammar/${termId}`);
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
  
  // Helper to determine term class based on status
  const getTermClass = (term) => {
    const hasStub = term.elements?.some(e => e.type === 'stub');
    const hasResearch = term.elements?.some(e => e.type === 'research');
    const isUnvalidated = term.validated !== true;
    
    if (hasResearch) return 'research-term';
    if (hasStub) return 'stub-term';
    if (isUnvalidated) return 'unvalidated-term';
    return '';
  };

  // Helper to render badges
  const renderBadges = (term, isHeader = false) => {
    const hasStub = term.elements?.some(e => e.type === 'stub');
    const hasResearch = term.elements?.some(e => e.type === 'research');
    const isUnvalidated = term.validated !== true;
    
    const badges = [];
    if (hasResearch) badges.push(<div key="research" className="research-label">Research</div>);
    if (hasStub) badges.push(<div key="stub" className="stub-label">Stub</div>);
    if (isUnvalidated) badges.push(<div key="placeholder" className="unvalidated-label">Placeholder</div>);

    if (badges.length === 0) return null;
    
    if (isHeader) {
      return <>{badges}</>;
    }
    
    return <div className="badge-container">{badges}</div>;
  };

  return (
    <div className={`grammar-reference-page ${isOpen && isExpanded ? 'with-expanded-sidebar' : ''}`}>
      <h2>Grammar Reference</h2>
      <p className="grammar-reference-intro">
        Browse the grammar reference to learn more about te reo Māori grammar concepts. 
        Click on any term to open a detailed explanation.
      </p>
      
      {hasTemporaryChanges && (
        <div className="temporary-data-notice">
          <p>
            <strong>Note:</strong> You are viewing temporary grammar data that will be lost on page refresh. 
            These changes were made in the debug editor and are not saved to the source files.
          </p>
        </div>
      )}
      
      {/* Combined controls row with both search and expand/collapse */}
      <div className="grammar-controls-row">
        <div className="grammar-reference-search">
          <input
            type="text"
            placeholder="Search grammar terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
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
                className={`grammar-reference-card card search-result-card ${getTermClass(term)}`}
                onClick={() => handleOpenGlossary(term.id)}
              >
                {renderBadges(term)}
                <h4>{term.term}</h4>
                {term.maoriTerm && <p className="maori-term">{term.maoriTerm}</p>}
                {/* Show parent term if available in the hierarchy */}
                {(() => {
                  // Use null-safe access with fallback to empty object
                  const safeChildTermsByParent = childTermsByParent || {};
                  
                  // Find parent ID if it exists
                  const parentId = Object.entries(safeChildTermsByParent).length > 0 ?
                    Object.entries(safeChildTermsByParent).find(([parent, children]) => 
                      children && children.some(child => child && child.id === term.id)
                    )?.[0] : null;
                  
                  return parentId ? (
                    <div className="parent-term-info">
                      <span>{findTermById(parentId)?.term || ''}</span>
                    </div>
                  ) : null;
                })()}
                <p className="term-definition">{term.shortDefinition}</p>
                <button className="read-more-btn">View Term</button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Hierarchical structure for normal browsing */
        <div className="grammar-reference-container">
          {/* Top-level hierarchy terms */}
          {topLevelTerms.map((topLevelTerm) => {
            const hasChildren = (childTermsByParent[topLevelTerm.id] || []).length > 0;
            
            return (
            <div key={topLevelTerm.id} className="term-category-section top-level-category">
              <div 
                className="parent-term-header top-level-header"
                onClick={hasChildren ? () => toggleSection(topLevelTerm.id) : undefined}
              >
                <div className="header-content">
                  <h3>{topLevelTerm.term}{topLevelTerm.maoriTerm ? ` (${topLevelTerm.maoriTerm})` : ''}</h3>
                  <p>{topLevelTerm.shortDefinition}</p>
                  {renderBadges(topLevelTerm, true)}
                </div>
                <div className="header-controls">
                  {hasChildren && (
                    <button 
                      className="collapse-toggle-btn"
                      onClick={(e) => toggleSection(topLevelTerm.id, e)}
                      aria-label={collapsedSections[topLevelTerm.id] ? 'Expand section' : 'Collapse section'}
                    >
                      {collapsedSections[topLevelTerm.id] ? '+' : '-'}
                    </button>
                  )}
                  <button 
                    className="view-term-btn"
                    onClick={(e) => handleOpenGlossary(topLevelTerm.id, e)}
                  >
                    View Term
                  </button>
                </div>
              </div>
              
              {hasChildren && (
              <div className={`category-content ${collapsedSections[topLevelTerm.id] ? 'collapsed' : ''}` }>
              
              {/* Mid-level (Level 2) children */}
              {(childTermsByParent[topLevelTerm.id] || []).map((midLevelTerm) => {
                const hasMidLevelChildren = (childTermsByParent[midLevelTerm.id] || []).length > 0;
                
                return (
                <div key={midLevelTerm.id} className="term-category-section mid-level-category">
                  <div 
                    className="parent-term-header mid-level-header"
                    onClick={hasMidLevelChildren ? () => toggleSection(midLevelTerm.id) : undefined}
                  >
                    <div className="header-content">
                      <div className="mid-level-breadcrumb">
                        <span className="breadcrumb-parent">{topLevelTerm.term}</span>
                        <span className="breadcrumb-separator">›</span>
                      </div>
                      <h4>{midLevelTerm.term}{midLevelTerm.maoriTerm ? ` (${midLevelTerm.maoriTerm})` : ''}</h4>
                      <p>{midLevelTerm.shortDefinition}</p>
                      {renderBadges(midLevelTerm, true)}
                    </div>
                    <div className="header-controls">
                      {hasMidLevelChildren && (
                        <button 
                          className="collapse-toggle-btn mid-level-toggle"
                          onClick={(e) => toggleSection(midLevelTerm.id, e)}
                          aria-label={collapsedSections[midLevelTerm.id] ? 'Expand section' : 'Collapse section'}
                        >
                          {collapsedSections[midLevelTerm.id] ? '+' : '-'}
                        </button>
                      )}
                      <button 
                        className="view-term-btn mid-level-btn"
                        onClick={(e) => handleOpenGlossary(midLevelTerm.id, e)}
                      >
                        View Term
                      </button>
                    </div>
                  </div>
                  
                  {hasMidLevelChildren && (
                  <div className={`category-content ${collapsedSections[midLevelTerm.id] ? 'collapsed' : ''}` }>
                  
                  {/* Leaf-level (Level 3) children */}
                  <div className="grammar-reference-grid child-terms-grid">
                    {(childTermsByParent[midLevelTerm.id] || []).map((leafTerm) => {
                      // Get level 3 children for this level 2 term
                      const level4Children = level4ByLevel3Parent[leafTerm.id] || [];
                      const hasLevel4Children = level4Children.length > 0;
                      
                      return (
                        <div 
                          key={leafTerm.id} 
                          className={`grammar-reference-card card child-term-card ${getTermClass(leafTerm)} ${hasLevel4Children ? 'has-level4-children' : ''}`} 
                          onClick={() => handleOpenGlossary(leafTerm.id)}
                        >
                          {renderBadges(leafTerm)}
                          <div className="leaf-level-breadcrumb">
                            <span className="breadcrumb-parent">{midLevelTerm.term}</span>
                            <span className="breadcrumb-separator">›</span>
                          </div>
                          <h5>{leafTerm.term}</h5>
                          {leafTerm.maoriTerm && <p className="maori-term">{leafTerm.maoriTerm}</p>}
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
                          
                          <button className="read-more-btn">View Term</button>
                        </div>
                      );
                    })}
                  </div>
                  </div>
                  )}
                </div>
              );
              })}
              </div> 
              )}
            </div>
          );
          })}
          
          {/* Standalone terms */}
          {sortedStandaloneTerms.length > 0 && (
            <div className="term-category-section standalone-terms-section">
              <h3 className="standalone-terms-header">Other Grammar Terms</h3>
              <div className="grammar-reference-grid standalone-terms-grid">
                {sortedStandaloneTerms.map((term) => (
                  <div 
                    key={term.id} 
                    className={`grammar-reference-card standalone-term-card ${getTermClass(term)}`} 
                    onClick={() => handleOpenGlossary(term.id)}
                  >
                    {renderBadges(term)}
                    <h3>{term.term}</h3>
                    {term.maoriTerm && <p className="maori-term">{term.maoriTerm}</p>}
                    <p className="term-definition">{term.shortDefinition}</p>
                    <button className="read-more-btn">View Term</button>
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