import React, { useMemo } from 'react';
import useGlossary from '../../hooks/useGlossary';
import './GlossaryLink.css';

const GlossaryLink = ({ termId, children }) => {
  const { openGlossary, findTermById } = useGlossary();
  
  // Use useMemo to prevent finding the term on every render
  const term = useMemo(() => findTermById(termId), [findTermById, termId]);
  
  // Create the handler with a stable reference
  const handleClick = (e) => {
    e.preventDefault();
    openGlossary(termId);
  };
  
  // If term doesn't exist, just render the children without a link
  if (!term) {
    return <>{children}</>;
  }
  
  return (
    <span className="glossary-link" onClick={handleClick} title={`Click to learn more about ${term.term}`}>
      <span className="glossary-term-text">{children}</span>
      <span className="glossary-link-icon" aria-hidden="true">ⓘ</span>
    </span>
  );
};

// Use memo to prevent unnecessary re-renders
export default React.memo(GlossaryLink);