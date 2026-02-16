import React, { useState, useEffect, useCallback } from 'react';
import useGlossary from '../../hooks/useGlossary';
import GlossaryTermDetail from './GlossaryTermDetail';
import Footnotes from '../common/Footnotes';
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
    isLoading, // Destructure isLoading
    searchTerms,
    sidebarView,
    setSidebarView,
    findTermById,
    hasTemporaryChanges,
    getListScrollPos,
    setListScrollPos,
    history,
    goBack
  } = useGlossary();

  const [searchQuery, setSearchQuery] = useState('');
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);

  // Refs for scroll position management
  const contentRef = React.useRef(null);
  const isRestoring = React.useRef(false);

  // Restore scroll position when switching back to list view
  React.useLayoutEffect(() => {
    if (sidebarView === 'list' && contentRef.current) {
      isRestoring.current = true;
      contentRef.current.scrollTop = getListScrollPos();
      // Small timeout to allow potential browser scroll events to settle
      setTimeout(() => {
        if (isRestoring.current) {
          isRestoring.current = false;
        }
      }, 100);
    }
  }, [sidebarView, getListScrollPos]);

  // Helper function to highlight search matches in text
  const highlightMatch = useCallback((text, query) => {
    // ... existing code ...
    if (!text || !query) return text;

    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();

    if (!lowerText.includes(lowerQuery)) return text;

    const parts = lowerText.split(lowerQuery);
    let result = [];
    let lastIndex = 0;

    // Build array of parts and highlighted matches
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const startIndex = lastIndex;
      const endIndex = startIndex + part.length;

      // Add the regular part
      result.push(text.substring(startIndex, endIndex));
      lastIndex = endIndex;

      // Add the highlighted match if not the last part
      if (i < parts.length - 1) {
        const matchText = text.substring(lastIndex, lastIndex + lowerQuery.length);
        result.push(<span className="highlighted-term" key={i}>{matchText}</span>);
        lastIndex += lowerQuery.length;
      }
    }

    return result;
  }, []);

  // Clear search when reopening the glossary
  useEffect(() => {
    if (isOpen) {
      setSearchQuery('');
    }
  }, [isOpen]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShowCopyFeedback(true);
      setTimeout(() => setShowCopyFeedback(false), 2000);
    });
  };

  // If glossary is not open, don't render anything
  if (!isOpen) return null;

  // If loading, show simple loading state
  if (isLoading) {
    return (
      <div className={`glossary-sidebar ${isOpen ? 'open' : ''} ${isExpanded ? 'expanded' : ''}`}>
        <div className="glossary-header">
          <div className="container header-container">
            <h2>Grammar Reference</h2>
            <button className="close-btn" onClick={closeGlossary}>Close</button>
          </div>
        </div>
        <div className="glossary-content loading-container">
          <p>Loading glossary terms...</p>
        </div>
      </div>
    );
  }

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
    // Save scroll position before navigating away if coming from list view
    if (sidebarView === 'list' && contentRef.current) {
      setListScrollPos(contentRef.current.scrollTop);
    }

    setActiveTerm(term);
    setSearchQuery('');
    setSidebarView('detail');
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
          {glossaryData.map(term => {
            const hasStub = term.elements?.some(e => e.type === 'stub');
            const hasResearch = term.elements?.some(e => e.type === 'research');
            const isUnvalidated = term.validated !== true;
            
            let itemClass = '';
            if (hasResearch) itemClass = 'research-term';
            else if (hasStub) itemClass = 'stub-term';
            else if (isUnvalidated) itemClass = 'unvalidated-term';
            
            return (
              <li key={term.id} onClick={() => handleTermClick(term)} className={itemClass}>
                <div className="term-title">{term.term}</div>
                <div className="term-maori">{term.maoriTerm}</div>
                {(() => {
                  const badges = [];
                  if (hasResearch) badges.push(<div key="research" className="research-label">Research</div>);
                  if (hasStub) badges.push(<div key="stub" className="stub-label">Stub</div>);
                  if (isUnvalidated) badges.push(<div key="placeholder" className="unvalidated-label">Placeholder</div>);

                  if (badges.length > 0) return <div className="badge-container">{badges}</div>;
                  return null;
                })()}
              </li>
            );
          })}

        </ul>
      </div>
    );
  };

  const renderSearchResults = () => {
    // Normal execution without debug logs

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

    // First 40 terms are likely the most relevant matches (name matches or content matches)
    // Remaining terms are likely context/ancestors
    const matchCutoff = Math.min(40, filteredTerms.length);
    const highPriorityTerms = filteredTerms.slice(0, matchCutoff);
    const lowPriorityTerms = filteredTerms.slice(matchCutoff);

    return (
      <div className="glossary-search-results">
        <h3>Search Results for "{searchQuery}"</h3>

        {/* Main results section */}
        <ul className="search-results-list">
          {highPriorityTerms.map(term => {
            const hasStub = term.elements?.some(e => e.type === 'stub');
            const hasResearch = term.elements?.some(e => e.type === 'research');
            const isUnvalidated = term.validated !== true;

            let itemClass = '';
            if (hasResearch) itemClass = 'research-term';
            else if (hasStub) itemClass = 'stub-term';
            else if (isUnvalidated) itemClass = 'unvalidated-term';

            return (
            <li
              key={term.id}
              onClick={() => handleTermClick(term)}
              className={`search-result-item ${itemClass}`}
            >
              <div className="result-header">
                <div className="term-title">
                  {highlightMatch(term.term, searchQuery)}
                </div>
                {term.maoriTerm && (
                  <div className="term-maori">
                    {highlightMatch(term.maoriTerm, searchQuery)}
                  </div>
                )}
              </div>

              {/* Simplified breadcrumb - only show if needed */}
              {term.parentTerm && (
                <div className="result-simple-path">
                  {findTermById(term.parentTerm)?.term || ''}
                </div>
              )}

              <div className="term-short-def">
                {term.shortDefinition ? highlightMatch(term.shortDefinition, searchQuery) : ''}
              </div>


              
              {(() => {
                const badges = [];
                if (hasResearch) badges.push(<div key="research" className="research-label">Research</div>);
                if (hasStub) badges.push(<div key="stub" className="stub-label">Stub</div>);
                if (isUnvalidated) badges.push(<div key="placeholder" className="unvalidated-label">Placeholder</div>);

                if (badges.length > 0) return <div className="badge-container">{badges}</div>;
                return null;
              })()}
            </li>
            );
          })}
        </ul>

        {/* Show any remaining terms (likely context terms) in a simplified format */}
        {lowPriorityTerms.length > 0 && (
          <div className="context-terms-section">
            <h4 className="context-heading">Related Context</h4>
            <ul className="context-terms-list">
              {lowPriorityTerms.map(term => (
                <li
                  key={term.id}
                  onClick={() => handleTermClick(term)}
                  className="context-term-item"
                >
                  {term.term}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const handleScroll = (e) => {
    if (sidebarView === 'list' && !isRestoring.current) {
      setListScrollPos(e.target.scrollTop);
    }
  };

  return (
    <div className={`glossary-sidebar ${isOpen ? 'open' : ''} ${isExpanded ? 'expanded' : ''}`}>
      {/* Removed the expand toggle button from here */}

      <div className="glossary-header">
        <div className="container header-container">
          <div className="title-with-expand">
            <button
              className="expand-collapse-btn"
              onClick={toggleExpanded}
              title={isExpanded ? "Switch to compact view" : "Switch to wide view"}
              aria-label={isExpanded ? "Switch to compact view" : "Switch to wide view"}
            >
              {isExpanded ? "Compact View" : "Wide View"}
            </button>
            <h2>Grammar Reference</h2>
          </div>
          <div className="header-controls">
            <button
              className="close-btn"
              onClick={closeGlossary}
              aria-label="Close grammar reference"
            >Close Sidebar</button>
          </div>
        </div>
      </div>

      <div className="glossary-search">
        {history.length > 0 && sidebarView === 'detail' && (
          <button 
            className="history-back-btn" 
            onClick={goBack}
            title="Go back to previous term"
          >
            ←
          </button>
        )}
        <input
          type="text"
          placeholder="Search terms..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <button className="browse-btn" onClick={() => setSidebarView('list')}>
          Browse All
        </button>

        {hasTemporaryChanges && (
          <div className="temporary-data-notice">
            <p>
              <strong>Note:</strong> You are viewing temporary grammar data that will be lost on page refresh.
              These changes were made in the debug editor and are not saved to the source files.
            </p>
          </div>
        )}
      </div>

      <div 
        className="glossary-content" 
        ref={contentRef}
        onScroll={handleScroll}
      >
        {sidebarView === 'detail' && activeTerm && (
          <GlossaryTermDetail term={activeTerm} />
        )}

        {sidebarView === 'list' && renderTermsList()}

        {sidebarView === 'search' && renderSearchResults()}
        
        {/* Show footnotes for any citations in the glossary content */}
        {sidebarView === 'detail' && <Footnotes />}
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