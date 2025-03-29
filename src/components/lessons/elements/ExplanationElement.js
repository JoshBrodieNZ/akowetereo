import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * ExplanationElement - Renders an explanation box with title and content
 * 
 * @param {Object} props
 * @param {string} props.content - Markdown text content for the explanation
 * @returns {JSX.Element} - Rendered explanation element
 */
const ExplanationElement = ({ content }) => {
  if (!content) return null;
  
  return (
    <div className="explanation-box">
      <h4>Explanation</h4>
      <div className="explanation-content">
        <MarkdownWithGlossary text={content} />
      </div>
    </div>
  );
};

export default ExplanationElement;