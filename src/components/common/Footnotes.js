import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCitations } from '../../contexts/CitationContext';
import './Footnotes.css';

/**
 * Footnotes component that displays all citations collected on the current page
 * Should be placed once at the bottom of each page/view that may contain citations
 */
const Footnotes = () => {
  const { getCitations, resetCitations } = useCitations();
  const location = useLocation();
  const navigate = useNavigate();
  const citations = getCitations();
  
  // Reset citations when navigating to a new page
  useEffect(() => {
    resetCitations();
  }, [location.pathname, resetCitations]);
  
  if (citations.length === 0) {
    return null;
  }
  
  return (
    <div className="footnotes-section">
      <hr className="footnotes-divider" />
      <h3 className="footnotes-heading">References</h3>
      <ol className="footnotes-list">
        {citations.map((citation, index) => (
          <li 
            key={index} 
            id={`footnote-${index + 1}`}
            className="footnote-item"
          >
            {citation.resource ? (
              <>
                <span className="footnote-author">
                  {citation.resource.author && `${citation.resource.author}. `}
                </span>
                <span className="footnote-title">
                  <em>{citation.resource.title}</em>
                </span>
                {citation.pageNumber && (
                  <span className="footnote-page">, p. {citation.pageNumber}</span>
                )}
                {'. '}
                <a 
                  href={`/resources/${citation.resourceId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/resources/${citation.resourceId}`);
                  }}
                  className="footnote-link"
                >
                  View resource
                </a>
              </>
            ) : (
              <span className="footnote-missing">
                Resource not found: {citation.resourceId}
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Footnotes;
