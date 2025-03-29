import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * ExplanationElement - Renders an explanation box with title and content
 * 
 * @param {Object} props
 * @param {string} props.content - Markdown text content for the explanation
 * @param {string} [props.title] - Optional title for the explanation (defaults to "Explanation")
 * @param {string} [props.className] - Optional additional CSS class
 * @returns {JSX.Element} - Rendered explanation element
 */
const ExplanationElement = ({ content, title = 'Explanation', className = '' }) => {
  if (!content) return null;
  
  return (
    <div className={`explanation-box ${className}`}>
      <h4>{title}</h4>
      <div className="explanation-content">
        <MarkdownWithGlossary text={content} />
      </div>
    </div>
  );
};

export default ExplanationElement;