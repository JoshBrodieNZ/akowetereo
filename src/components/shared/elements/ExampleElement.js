import React, { useState } from 'react';
import SentenceHighlighter from '../../lessons/SentenceHighlighter';
import SentenceAnalyzerModal from '../../lessons/SentenceAnalyzerModal';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';

/**
 * ExampleElement - Renders an example with sentence, translation, breakdown, and optional note
 * This is a shared component for both lessons and glossary items.
 * 
 * For lessons, props include: sentence, translation, breakdown, note
 * For glossary, props include: maori, english, explanation, breakdown
 * 
 * @param {Object} props
 * @param {string} props.sentence - Example sentence in te reo Māori (for lessons)
 * @param {string} props.maori - Example sentence in te reo Māori (for glossary)
 * @param {string} props.translation - English translation (for lessons)
 * @param {string} props.english - English translation (for glossary)
 * @param {string} props.explanation - Explanation of the example (for glossary)
 * @param {Object} props.breakdown - Sentence breakdown at different levels
 * @param {string} [props.note] - Optional note about the example
 * @param {string} [props.className] - Optional additional CSS class
 * @param {Function} [props.onOpenModal] - Optional callback for opening in modal (overrides internal handler)
 * @returns {JSX.Element} - Rendered example element
 */
const ExampleElement = ({ 
  sentence, 
  maori, 
  translation, 
  english, 
  explanation, 
  breakdown, 
  note,
  simpleLanguage = false,
  className = '',
  onOpenModal
}) => {
  const [analyzerModalOpen, setAnalyzerModalOpen] = useState(false);
  // Support both naming conventions (lesson vs glossary)
  const maoriText = sentence || maori;
  const englishText = translation || english;
  
  if (!maoriText || !englishText) return null;
  
  const hasBreakdown = breakdown && 
    Object.values(breakdown).some(level => level && level.length > 0);
  
  return (
    <div className={`example-box ${className}`}>
      <h4>{maoriText}</h4>
      
      <div className="simple-example">
        <p className="sentence-translation">
          <strong>Translation:</strong> {englishText}
        </p>
      </div>
      
      {/* Show explanation if provided (usually for glossary terms) */}
      {explanation && (
        <div className="example-explanation">
          <MarkdownWithGlossary text={explanation} />
        </div>
      )}
      
      {hasBreakdown && (
        <SentenceHighlighter 
          sentence={maoriText}
          translation={englishText}
          breakdown={breakdown}
          simpleLanguage={simpleLanguage}
          onOpenModal={onOpenModal || (() => setAnalyzerModalOpen(true))}
        />
      )}
      
      {/* Analyzer Modal */}
      {analyzerModalOpen && (
        <SentenceAnalyzerModal
          isOpen={analyzerModalOpen}
          onClose={() => setAnalyzerModalOpen(false)}
          sentence={maoriText}
          translation={englishText}
          breakdown={breakdown}
          simpleLanguage={simpleLanguage}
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