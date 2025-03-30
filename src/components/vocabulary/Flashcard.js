import React, { useMemo } from 'react';
import useGlossary from '../../hooks/useGlossary';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import { validateGlossaryLinks } from '../../utils/glossaryUtils';
import './Flashcard.css';

const Flashcard = ({ word, isRevealed, onReveal }) => {
  const { openGlossary } = useGlossary();
  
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
          
          <div className={`word-content ${isRevealed ? 'visible' : 'hidden'} ${!word.example ? 'no-example' : ''}`}>
            <div className={`word-english ${!word.example ? 'emphasized' : ''}`}><MarkdownWithGlossary text={word.english} /></div>
            
            {word.example && (
              <div className="word-example">
                <div className="example-text"><MarkdownWithGlossary text={word.example} /></div>
                <div className="example-translation"><MarkdownWithGlossary text={word.exampleTranslation} /></div>
              </div>
            )}
            
            {/* Support for both notes (old) and note (new) fields, but only if not empty */}
            {((word.notes && word.notes.trim()) || (word.note && word.note.trim())) && (
              <div className="word-notes"><MarkdownWithGlossary text={word.notes || word.note} /></div>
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
        </div>
      </div>
    </div>
  );
};

export default Flashcard;