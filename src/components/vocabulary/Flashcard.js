import React, { useState } from 'react';
import useGlossary from '../../hooks/useGlossary';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './Flashcard.css';

const Flashcard = ({ word, isRevealed, onReveal }) => {
  const { openGlossary } = useGlossary();
  const [notesExpanded, setNotesExpanded] = useState(false);
  
  const toggleNotes = (e) => {
    e.stopPropagation();
    setNotesExpanded(prev => !prev);
  };
  
  // Determine if this word has notes
  const hasNotes = isRevealed && ((word.notes && word.notes.trim()) || (word.note && word.note.trim()));
  
  return (
    <div className={`flashcard ${isRevealed ? 'revealed' : ''}`}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <div className="word-container">
            <h3 className="word-maori">{word.maori}</h3>
          </div>
          
          <button 
            className="reveal-btn" 
            onClick={onReveal}
          >
            Reveal Translation
          </button>
        </div>
        
        <div className="flashcard-back">
          <div className="word-container">
            <h3 className="word-maori">{word.maori}</h3>
          </div>
          
          <div className={`word-content ${isRevealed ? 'visible' : 'hidden'} ${!word.example ? 'no-example' : ''} ${hasNotes && notesExpanded ? 'content-hidden' : ''}`}>
            <div className={`word-english ${!word.example ? 'emphasized' : ''}`}>
              <MarkdownWithGlossary text={word.english} />
            </div>
            
            {word.example && (
              <div className="word-example">
                <div className="example-banner">EXAMPLE</div>
                <div className="example-text"><MarkdownWithGlossary text={word.example} /></div>
                <div className="example-translation"><MarkdownWithGlossary text={word.exampleTranslation} /></div>
              </div>
            )}
            
            {word.relatedGlossaryTerms && word.relatedGlossaryTerms.length > 0 && (
              <div className="related-terms">
                <p className="related-label">Related grammar:</p>
                <div className="term-buttons">
                  {word.relatedGlossaryTerms.map(termId => (
                    <button
                      key={termId}
                      className="glossary-btn"
                      onClick={() => openGlossary(termId)}
                    >
                      View term
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Notes banner positioned in the corner when collapsed, or expanded full */}
          {hasNotes && (
            <div className={`word-notes-banner ${notesExpanded ? 'expanded' : 'corner-note'}`}>
              <div className="notes-banner-header" onClick={toggleNotes}>
                <div className="notes-banner-label">{notesExpanded ? 'CLOSE' : 'NOTE'}</div>
                <div className="notes-expand-icon">{notesExpanded ? '−' : '+'}</div>
              </div>
              <div className={`notes-content ${notesExpanded ? 'visible' : 'hidden'}`}>
                <MarkdownWithGlossary text={word.notes || word.note} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Flashcard;