import React, { useState, useEffect } from 'react';
import useGlossary from '../../hooks/useGlossary';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import { useSettings } from '../../contexts/settings/SettingsContext';
import './Flashcard.css';

const Flashcard = ({ word, isRevealed, onReveal, glossaryMap }) => {
  const { openGlossary } = useGlossary();
  const { settings } = useSettings();
  const [notesExpanded, setNotesExpanded] = useState(false);
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  
  const variants = word.variants || [word];
  const activeWord = variants[activeVariantIndex] || variants[0];
  const hasMultiple = variants.length > 1;
  const showTabs = hasMultiple || (variants.length === 1 && activeWord.type);

  // Reset variant index when base word changes
  useEffect(() => {
    setActiveVariantIndex(0);
  }, [word.id]);
  
  const toggleNotes = (e) => {
    e.stopPropagation();
    setNotesExpanded(prev => !prev);
  };
  
  // Helper to get display label
  const getTypeLabel = (type) => {
    if (!type || !glossaryMap) return type;
    
    let entry = glossaryMap[type];
    if (!entry && type.startsWith('w-')) {
        entry = glossaryMap[type.substring(2)];
    }
    
    if (!entry) return type;
    return entry.label || entry.term || type;
  };

  // Determine if active variant has notes
  const hasNotes = isRevealed && ((activeWord.notes && activeWord.notes.trim()) || (activeWord.note && activeWord.note.trim()));
  
  return (
    <div className={`flashcard ${isRevealed ? 'revealed' : ''}`}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          {showTabs && settings.vocabListDefault.showTypeLabelOnUnrevealedCard && (
             <div className="flashcard-tabs-front">
               {variants.map((v, i) => (
                 <span key={v.id} className="tab-pill">
                   {getTypeLabel(v.type) || i+1}
                 </span>
               ))}
             </div>
          )}
          <div className="word-container">
            <h3 className="word-maori">{activeWord.maori}</h3>
          </div>
          
          <button 
            className="reveal-btn" 
            onClick={onReveal}
          >
            Reveal Translation
          </button>
        </div>
        
        <div className="flashcard-back">
           {showTabs && (
            <div className="flashcard-tabs">
               {variants.map((v, i) => (
                 hasMultiple ? (
                   <button 
                     key={v.id} 
                     className={`tab-btn ${i === activeVariantIndex ? 'active' : ''}`}
                     onClick={(e) => {
                       e.stopPropagation(); 
                       setActiveVariantIndex(i);
                     }}
                   >
                     {getTypeLabel(v.type) || i+1}
                   </button>
                 ) : (
                   <span key={v.id} className="tab-label-flashcard">
                     {getTypeLabel(v.type)}
                   </span>
                 )
               ))}
            </div>
          )}

          <div className="word-container">
            <h3 className="word-maori">{activeWord.maori}</h3>
          </div>
          
          <div className={`word-content ${isRevealed ? 'visible' : 'hidden'} ${hasNotes && notesExpanded ? 'content-hidden' : ''}`}>
            <div className="word-english">
              <MarkdownWithGlossary text={activeWord.english} />
            </div>
            
            <div className="word-example">
              <div className="example-banner">EXAMPLE</div>
              {activeWord.example ? (
                <>
                  <div className="example-text"><MarkdownWithGlossary text={activeWord.example} /></div>
                  <div className="example-translation"><MarkdownWithGlossary text={activeWord.exampleTranslation} /></div>
                </>
              ) : (
                <div className="example-placeholder">
                  This word doesn't have any example sentences defined. We're still working on adding example sentences for all of the words, but if you want to write one yourself you can <a href="https://github.com/JoshBrodieNZ/akowetereo_data/issues/2" target="_blank" rel="noopener noreferrer">submit it here</a>.
                </div>
              )}
            </div>
            
            {activeWord.relatedGlossaryTerms && activeWord.relatedGlossaryTerms.length > 0 && (
              <div className="related-terms">
                <p className="related-label">Related grammar:</p>
                <div className="term-buttons">
                  {activeWord.relatedGlossaryTerms.map(termId => (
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
                <MarkdownWithGlossary text={activeWord.notes || activeWord.note} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Flashcard;