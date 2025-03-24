import React, { useEffect, useRef } from 'react';
import Modal from '../common/Modal';
import SentenceHighlighter from './SentenceHighlighter';
import './SentenceAnalyzerModal.css';

const SentenceAnalyzerModal = ({ isOpen, onClose, sentence, translation, breakdown }) => {
  const analyzerRef = useRef(null);
  
  // Use effect to auto-expand the analyzer when the modal opens
  useEffect(() => {
    if (isOpen && analyzerRef.current) {
      // Find and click the expand button after a short delay to ensure DOM is ready
      setTimeout(() => {
        const expandBtn = analyzerRef.current.querySelector('.expand-btn');
        if (expandBtn) {
          expandBtn.click();
        }
      }, 100);
    }
  }, [isOpen]);
  
  if (!breakdown) return null;

  // Ensure Modal component exists before rendering
  if (!Modal) {
    console.error('Modal component is undefined');
    return null;
  }
  
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Sentence Analysis"
    >
      <div className="analyzer-modal-content">
        <div className="analyzer-modal-sentence">
          <p className="maori-sentence">{sentence}</p>
          <p className="english-translation">{translation}</p>
        </div>
        <div className="analyzer-container" ref={analyzerRef}>
          {/* Use a wrapper div to apply styling and forced expansion */}
          <div className="force-expanded-highlighter">
            <SentenceHighlighter 
              sentence={sentence} 
              translation={translation}
              breakdown={breakdown}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SentenceAnalyzerModal;