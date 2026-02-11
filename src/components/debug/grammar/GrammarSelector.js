import React, { useState } from 'react';
import './GrammarSelector.css';

const GrammarSelector = ({ terms, selectedTermId, onSelectTerm, termsByLevel, hierarchy, onMoveTerm }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('hierarchy'); // 'hierarchy' or 'list'
  const [hideValidated, setHideValidated] = useState(false);
  

  const [expandedNodes, setExpandedNodes] = useState({});

  const toggleNode = (termId, e) => {
    e.stopPropagation(); // Prevent selection when toggling
    setExpandedNodes(prev => ({
      ...prev,
      [termId]: !prev[termId]
    }));
  };

  // Filter terms by search query and validation status
  const filteredTerms = terms.filter(term => {
    // Filter by validation status
    if (hideValidated && term.validated) {
      return false;
    }
    
    // Filter by search query
    if (searchTerm) {
      return (term.term && term.term.toLowerCase().includes(searchTerm.toLowerCase())) || 
             (term.maoriTerm && term.maoriTerm.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    return true;
  });

  // Render terms in hierarchical view (recursive tree)
  const renderHierarchyView = () => {
    const rootTerms = termsByLevel && termsByLevel[0] ? termsByLevel[0] : [];
    
    // Helper to render a term and its children recursively
    const renderTermNode = (term, currentLevel) => {
      // Check if this term should be hidden
      if (hideValidated && term.validated) return null;
      
      const matchesSearch = searchTerm && (
        (term.term && term.term.toLowerCase().includes(searchTerm.toLowerCase())) || 
        (term.maoriTerm && term.maoriTerm.toLowerCase().includes(searchTerm.toLowerCase()))
      );

      if (searchTerm && !matchesSearch) {
          // If strict filtering is desired we'd return null here.
          // But strict filtering breaks the tree view if parents don't match.
          // For now, let's hide only if it doesn't match AND no children match (if we were doing deep search)
          // Given the current implementation just filters top level blindly in the original code,
          // let's stick to hiding non-matching nodes for now, as implemented previously.
          return null;
      }
      
      let childIds = [];
      if (hierarchy && hierarchy[term.id]) {
        childIds = hierarchy[term.id];
      }
      
      const children = childIds
        .map(id => terms.find(t => t.id === id))
        .filter(Boolean); // Filter out not found terms
        
      // DO NOT sort by name here to respect hierarchy order
      // .sort((a, b) => a.term.localeCompare(b.term));

      const hasChildren = children.length > 0;
      const isExpanded = expandedNodes[term.id];
      
      return (
        <div key={term.id} className="hierarchy-node">
          <div 
            className={`term-item level-${currentLevel} ${selectedTermId === term.id ? 'selected' : ''} ${term.validated ? 'validated' : ''}`}
            onClick={() => onSelectTerm(term.id)}
            style={{ paddingLeft: `${currentLevel * 1.2}rem` }}
          >
             <div className="term-content-wrapper">
               {hasChildren ? (
                 <span 
                   className={`tree-toggle ${isExpanded ? 'expanded' : ''}`}
                   onClick={(e) => toggleNode(term.id, e)}
                 >
                   ▶
                 </span>
               ) : (
                 <span className="tree-toggle-placeholder"></span>
               )}
               
               <div className="term-info">
                 <span className="term-name">{term.term}</span>
                 {term.maoriTerm && <span className="term-maori">({term.maoriTerm})</span>}
               </div>

               {/* Reorder Controls */}
               {onMoveTerm && (
                  <div className="reorder-controls" onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="reorder-btn" 
                      onClick={() => onMoveTerm(term.id, 'up')}
                      title="Move Up"
                    >
                      ↑
                    </button>
                    <button 
                      className="reorder-btn" 
                      onClick={() => onMoveTerm(term.id, 'down')}
                      title="Move Down"
                    >
                      ↓
                    </button>
                  </div>
               )}
               
               {hasChildren && <span className="child-count">{children.length}</span>}
             </div>
          </div>
          
          {hasChildren && isExpanded && (
            <div className="node-children">
              {children.map(child => renderTermNode(child, currentLevel + 1))}
            </div>
          )}
        </div>
      );
    };

    if (!termsByLevel || Object.keys(termsByLevel).length === 0) {
        return <div className="no-results">No hierarchy data available.</div>;
    }

    return (
      <div className="hierarchy-view tree-view">
        {/* Only render actual hierarchy roots (terms that are keys in the hierarchy object) here */}
        {(() => {
          // Filter root terms to only strictly include those that are defined as parents in the hierarchy
          // OR those that are explicitly level 0. 
          // But for reordering to work effectively, we should probably only show the reorderable ones together.
          
          const hierarchyKeys = hierarchy ? Object.keys(hierarchy) : [];
          
          // Split rootTerms into ordered roots and others
          const orderedRoots = rootTerms.filter(t => hierarchyKeys.includes(t.id));
          const unorderedRoots = rootTerms.filter(t => !hierarchyKeys.includes(t.id));
          
          // Combine 'unordered roots' with explicit standalone terms (level -1)
          const allStandalone = [
            ...unorderedRoots,
            ...(termsByLevel['-1'] || [])
          ];

          return (
            <>
              {orderedRoots.length > 0 ? (
                <div className="tree-roots">
                   {orderedRoots
                     .sort((a, b) => {
                       const indexA = hierarchyKeys.indexOf(a.id);
                       const indexB = hierarchyKeys.indexOf(b.id);
                       return indexA - indexB;
                     })
                     .map(term => renderTermNode(term, 0))}
                </div>
              ) : (
                <div className="no-results">No hierarchy roots found.</div>
              )}
              
              {/* Render all standalone/unordered terms in their own section */}
              {allStandalone.length > 0 && (
                <div className="hierarchy-node standalone-section">
                   <div className="section-header">Standalone / Uncategorized</div>
                   {allStandalone
                      .sort((a, b) => a.term.localeCompare(b.term))
                      .filter(term => {
                          if (hideValidated && term.validated) return false;
                          if (searchTerm) {
                              return (term.term && term.term.toLowerCase().includes(searchTerm.toLowerCase())) || 
                                     (term.maoriTerm && term.maoriTerm.toLowerCase().includes(searchTerm.toLowerCase()));
                          }
                          return true;
                      })
                      .map(term => (
                         <div 
                           key={term.id}
                           className={`term-item level-0 ${selectedTermId === term.id ? 'selected' : ''} ${term.validated ? 'validated' : ''}`}
                           onClick={() => onSelectTerm(term.id)}
                         >
                           <div className="term-content-wrapper">
                             <span className="tree-toggle-placeholder"></span>
                             <div className="term-info">
                               <span className="term-name">{term.term}</span>
                               {term.maoriTerm && <span className="term-maori">({term.maoriTerm})</span>}
                             </div>
                           </div>
                         </div>
                      ))}
                </div>
              )}
            </>
          );
        })()}
      </div>
    );
  };
  
  // Render terms in list view
  const renderListView = () => {
    return (
      <div className="list-view">
        <div className="terms-list">
          {filteredTerms.length === 0 ? (
            <div className="no-results">No terms match your search</div>
          ) : (
            filteredTerms
              .sort((a, b) => a.term.localeCompare(b.term))
              .map(term => (
                <div 
                  key={term.id}
                  className={`term-item ${selectedTermId === term.id ? 'selected' : ''}`}
                  onClick={() => onSelectTerm(term.id)}
                >
                  <div className="term-info">
                    <span className="term-name">{term.term}</span>
                    <span className="term-maori">{term.maoriTerm}</span>
                  </div>
                  <span className="term-level">Level {term.hierarchyLevel || 0}</span>
                </div>
              ))
          )}
        </div>
      </div>
    );
  };
  
  return (
    <div className="grammar-selector">
      <div className="selector-toolbar">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search terms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-options">
          <label className="checkbox-filter">
            <input
              type="checkbox"
              checked={hideValidated}
              onChange={(e) => setHideValidated(e.target.checked)}
            />
            <span>Hide Validated</span>
          </label>
        </div>
        
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'hierarchy' ? 'active' : ''}`}
            onClick={() => setViewMode('hierarchy')}
          >
            Hierarchy
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
        </div>
      </div>
      
      {viewMode === 'hierarchy' ? renderHierarchyView() : renderListView()}
    </div>
  );
};

export default GrammarSelector;