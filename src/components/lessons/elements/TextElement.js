import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * TextElement - Renders markdown text content with glossary support
 * 
 * @param {Object} props
 * @param {string} props.content - Markdown text content
 * @returns {JSX.Element} - Rendered text element
 */
const TextElement = ({ content }) => {
  if (!content) return null;
  
  return (
    <div className="lesson-text">
      <MarkdownWithGlossary text={content} />
    </div>
  );
};

export default TextElement;