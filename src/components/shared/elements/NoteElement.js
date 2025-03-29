import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * NoteElement - Renders a note box with markdown content
 * 
 * @param {Object} props
 * @param {string} props.content - Markdown text content for the note
 * @param {string} [props.className] - Optional additional CSS class
 * @returns {JSX.Element} - Rendered note element
 */
const NoteElement = ({ content, className = '' }) => {
  if (!content) return null;
  
  return (
    <div className={`note-box ${className}`}>
      <div className="note-text">
        <span className="note-label">Note:</span>
        <MarkdownWithGlossary text={content} />
      </div>
    </div>
  );
};

export default NoteElement;