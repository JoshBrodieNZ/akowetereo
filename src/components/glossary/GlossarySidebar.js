import React, { useState } from 'react';
import useGlossary from '../../hooks/useGlossary';
import GlossaryTermDetail from './GlossaryTermDetail';
import './GlossarySidebar.css';

const GlossarySidebar = () => {
  const { 
    isOpen, 
    isExpanded, 
    closeGlossary, 
    toggleExpanded,
    activeTerm, 
    setActiveTerm, 
    glossaryData, 
    searchTerms,
    sidebarView,
    setSidebarView
  } = useGlossary();
  
  const [searchQuery, setSearchQuery] = useState('');
  
  // If glossary is not open, don't render anything
  if (!isOpen) return null;
  
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query) {
      setSidebarView('search');
    } else {
      setSidebarView('detail'); // Return to detail view if search is cleared
    }
  };
  
  const handleTermClick = (term) => {
    setActiveTerm(term);
    setSearchQuery('');
    setSidebarView('detail');
  };
  
  const handleBackToList = () => {
    setSidebarView('list');
  };
  
  const handleBackToDetail = () => {
    setSidebarView('detail');
  };
  
  const filteredTerms = searchQuery ? searchTerms(searchQuery) : glossaryData;
  
  const renderTermsList = () => {
    return (
      <div className="glossary-terms-list">
        <h3>Te Reo Māori Grammar Terms</h3>
        <ul>
          {glossaryData.map(term => (
            <li key={term.id} onClick={() => handleTermClick(term)}>
              <div className="term-title">{term.term}</div>
              <div className="term-maori">{term.maoriTerm}</div>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  const renderSearchResults = () => {
    if (filteredTerms.length === 0) {
      return (
        <div className="glossary-search-results">
          <p className="no-results">No terms found matching "{searchQuery}"</p>
          <button className="back-btn" onClick={handleBackToDetail}>
            Back to Term
          </button>
        </div>
      );
    }
    
    return (
      <div className="glossary-search-results">
        <h3>Search Results</h3>
        <ul>
          {filteredTerms.map(term => (
            <li key={term.id} onClick={() => handleTermClick(term)}>
              <div className="term-title">{term.term}</div>
              <div className="term-maori">{term.maoriTerm}</div>
              <div className="term-short-def">{term.shortDefinition}</div>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  return (
    <div className={`glossary-sidebar ${isOpen ? 'open' : ''} ${isExpanded ? 'expanded' : ''}`}>
      {/* Removed the expand toggle button from here */}
      
      <div className="glossary-header">
        <div className="title-with-expand">
          <button 
            className="expand-collapse-btn" 
            onClick={toggleExpanded}
            title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
          >
            {isExpanded ? "►" : "◄"}
          </button>
          <h2>Grammar Reference</h2>
        </div>
        <button 
          className="close-btn" 
          onClick={closeGlossary}
          aria-label="Close grammar reference"
        >×</button>
      </div>
      
      <div className="glossary-search">
        <input
          type="text"
          placeholder="Search terms..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <button className="browse-btn" onClick={() => setSidebarView('list')}>
          Browse All
        </button>
      </div>
      
      <div className="glossary-content">
        {sidebarView === 'detail' && activeTerm && (
          <GlossaryTermDetail term={activeTerm} />
        )}
        
        {sidebarView === 'list' && renderTermsList()}
        
        {sidebarView === 'search' && renderSearchResults()}
      </div>
      
      {sidebarView !== 'detail' && activeTerm && (
        <button className="back-btn-fixed" onClick={handleBackToDetail}>
          Back to "{activeTerm.term}"
        </button>
      )}
    </div>
  );
};

export default GlossarySidebar;