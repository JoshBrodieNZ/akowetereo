import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * TextElement - Renders markdown text content with glossary support
 * 
 * @param {Object} props
 * @param {string} props.content - Markdown text content
 * @param {string} [props.className] - Optional additional CSS class
 * @returns {JSX.Element} - Rendered text element
 */
const TextElement = ({ content, className = '' }) => {
  if (!content) return null;
  
  return (
    <div className={`content-text ${className}`}>
      <MarkdownWithGlossary text={content} />
    </div>
  );
};

export default TextElement;