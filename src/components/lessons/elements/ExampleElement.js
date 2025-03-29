import React from 'react';
import SentenceHighlighter from '../SentenceHighlighter';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * ExampleElement - Renders an example with sentence, translation, breakdown, and optional note
 * 
 * @param {Object} props
 * @param {string} props.sentence - Example sentence in te reo Māori
 * @param {string} props.translation - English translation
 * @param {Object} props.breakdown - Sentence breakdown at different levels
 * @param {string} [props.note] - Optional note about the example
 * @returns {JSX.Element} - Rendered example element
 */
const ExampleElement = ({ sentence, translation, breakdown, note }) => {
  if (!sentence || !translation) return null;
  
  const hasBreakdown = breakdown && 
    Object.values(breakdown).some(level => level && level.length > 0);
  
  return (
    <div className="example-box">
      <h4>{sentence}</h4>
      
      <div className="simple-example">
        <p className="sentence-translation">
          <strong>Translation:</strong> {translation}
        </p>
      </div>
      
      {hasBreakdown && (
        <SentenceHighlighter 
          sentence={sentence}
          translation={translation}
          breakdown={breakdown}
        />
      )}
      
      {note && (
        <div className="example-note">
          <MarkdownWithGlossary text={note} />
        </div>
      )}
    </div>
  );
};

export default ExampleElement;