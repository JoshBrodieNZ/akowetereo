import React from 'react';
import './SentenceAnalyzerModal.css';

// Simple modal without using the Modal component
const SimpleSentenceAnalyzerModal = ({ isOpen, onClose, sentence, translation, breakdown }) => {
  if (!isOpen || !breakdown) return null;

  // Prevent clicks inside the modal from closing it
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={handleModalClick}>
        <div className="modal-header">
          <h3>Sentence Analysis</h3>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-content">
          <div className="analyzer-modal-content">
            <div className="analyzer-modal-sentence">
              <p className="maori-sentence">{sentence}</p>
              <p className="english-translation">{translation}</p>
            </div>
            <div className="analyzer-details">
              <h4>Breakdown:</h4>
              <pre style={{ whiteSpace: 'pre-wrap' }}>
                {JSON.stringify(breakdown, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleSentenceAnalyzerModal;