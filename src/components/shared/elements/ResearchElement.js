import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';
import './ElementStyles.css';

/**
 * ResearchElement - Renders a research note with a link to GitHub issues
 */
const ResearchElement = ({ content, className = '' }) => {
  return (
    <div className={`research-box ${className}`}>
      <div className="research-header">
        <span className="research-icon">🔬</span>
        <span className="research-title">Further Research Required</span>
      </div>
      <div className="research-content">
        <MarkdownWithGlossary text={content} />
      </div>
      <div className="research-footer">
        <a 
          href="https://github.com/JoshBrodieNZ/akowetereo_data/issues" 
          target="_blank" 
          rel="noopener noreferrer"
          className="research-action-link"
        >
          Submit Clarification / Issue on GitHub
        </a>
      </div>
    </div>
  );
};

export default ResearchElement;
