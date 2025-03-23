import React from 'react';
import useGlossary from '../../hooks/useGlossary';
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
          
          <div className={`word-content ${isRevealed ? 'visible' : 'hidden'}`}>
            <p className="word-english">{word.english}</p>
            
            {word.example && (
              <div className="word-example">
                <p className="example-text">{word.example}</p>
                <p className="example-translation">{word.exampleTranslation}</p>
              </div>
            )}
            
            {/* Support for both notes (old) and note (new) fields */}
            {(word.notes || word.note) && (
              <p className="word-notes">{word.notes || word.note}</p>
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