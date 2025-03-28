import React, { useState } from 'react';
import './GrammarSelector.css';

const GrammarSelector = ({ terms, selectedTermId, onSelectTerm, termsByLevel }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('hierarchy'); // 'hierarchy' or 'list'
  
  // Filter terms by search query
  const filteredTerms = searchTerm
    ? terms.filter(term => 
        (term.term && term.term.toLowerCase().includes(searchTerm.toLowerCase())) || 
        (term.maoriTerm && term.maoriTerm.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : terms;
  
  // Render terms in hierarchical view
  const renderHierarchyView = () => {
    const levels = Object.keys(termsByLevel).sort((a, b) => parseInt(a) - parseInt(b));
    
    return (
      <div className="hierarchy-view">
        {levels.map(level => (
          <div key={level} className="hierarchy-level">
            <h4>Level {level}</h4>
            <div className="terms-list">
              {termsByLevel[level]
                .filter(term => 
                  !searchTerm || 
                  (term.term && term.term.toLowerCase().includes(searchTerm.toLowerCase())) || 
                  (term.maoriTerm && term.maoriTerm.toLowerCase().includes(searchTerm.toLowerCase()))
                )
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
                    {term.isParent && <span className="parent-indicator">+</span>}
                  </div>
                ))
              }
              {termsByLevel[level].filter(term => 
                !searchTerm || 
                (term.term && term.term.toLowerCase().includes(searchTerm.toLowerCase())) || 
                (term.maoriTerm && term.maoriTerm.toLowerCase().includes(searchTerm.toLowerCase()))
              ).length === 0 && (
                <div className="no-results">No terms match your search at this level</div>
              )}
            </div>
          </div>
        ))}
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