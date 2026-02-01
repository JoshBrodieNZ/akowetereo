import React from 'react';
import Modal from '../common/Modal';
import SentenceHighlighter from './SentenceHighlighter';
import './SentenceAnalyzerModal.css';

const SentenceAnalyzerModal = ({ isOpen, onClose, sentence, translation, breakdown, simpleLanguage }) => {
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
        <div className="analyzer-container">
          {/* Use a wrapper div to apply styling and set alwaysExpanded flag */}
          <div className="force-expanded-highlighter">
            <SentenceHighlighter 
              sentence={sentence} 
              translation={translation}
              breakdown={breakdown}
              alwaysExpanded={true}
              simpleLanguage={simpleLanguage}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SentenceAnalyzerModal;