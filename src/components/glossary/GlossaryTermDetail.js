import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import useGlossary from '../../hooks/useGlossary';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import { getParentTerm, getChildTerms, getAncestorPath } from '../../data/glossary';
import SentenceAnalyzerModal from '../lessons/SentenceAnalyzerModal';
import './GlossaryTermDetail.css';

// Utility function to normalize text from template literals
const normalizeMarkdownText = (text) => {
  if (!text) return '';
  
  // Remove common leading whitespace from all lines (caused by template literals)
  const lines = text.split('\n');
  
  // Find minimum leading whitespace (ignoring empty lines)
  const leadingSpaces = lines
    .filter(line => line.trim())
    .map(line => {
      const match = line.match(/^\s*/);
      return match ? match[0].length : 0;
    });
  
  const minLeadingSpace = Math.min(...leadingSpaces);
  
  // Remove that amount of whitespace from the beginning of all lines
  return lines
    .map(line => line.slice(minLeadingSpace))
    .join('\n')
    .trim(); // Also trim any leading/trailing whitespace
};

const GlossaryTermDetail = ({ term }) => {
  const { openGlossary } = useGlossary();
  
  // Add state for the analyzer modal
  const [analyzerModalOpen, setAnalyzerModalOpen] = useState(false);
  const [selectedExample, setSelectedExample] = useState(null);
  
  // Create a ref for the modal container - moved to top level
  const modalContainerRef = useRef(null);
  
  if (!term) return null;
  
  // Get parent term if this is a child term
  const parentTerm = term.parentTerm ? getParentTerm(term.id) : null;
  
  // Get child terms if this is a parent term
  const childTerms = term.isParent ? getChildTerms(term.id) : [];
  
  // Get the full ancestor path if this term has one
  const ancestorPath = term.breadcrumbPath ? getAncestorPath(term.id) : [];
  
  const handleTermClick = (termId) => {
    openGlossary(termId);
  };
  
  // Function to handle ESC key press
  const handleEscKeyPress = (event) => {
    if (event.key === 'Escape') {
      closeAnalyzerModal();
    }
  };
  
  const openAnalyzerModal = (example) => {
    setSelectedExample(example);
    setAnalyzerModalOpen(true);
    
    // Add event listener for ESC key
    document.addEventListener('keydown', handleEscKeyPress);
    
    // Prevent scrolling the body
    document.body.style.overflow = 'hidden';
  };
  
  const closeAnalyzerModal = () => {
    setAnalyzerModalOpen(false);
    setSelectedExample(null);
    
    // Remove event listener for ESC key
    document.removeEventListener('keydown', handleEscKeyPress);
    
    // Restore body scrolling
    document.body.style.overflow = 'auto';
  };
  
  return (
    <div className="glossary-term-detail">
      <div className="term-header-container">
        <h3 className="term-header">{term.term}</h3>
        {term.validated !== true && (
          <div className="unvalidated-term-badge">Placeholder Content</div>
        )}
      </div>
      <p className="term-maori-name">{term.maoriTerm}</p>
      
      {/* Show ancestor path if this term has one */}
      {ancestorPath.length > 0 && (
        <div className="ancestor-path">
          <div className="breadcrumb-trail">
            {ancestorPath.map((ancestor, index) => (
              <div key={ancestor.id} className="breadcrumb-item">
                <button 
                  className="ancestor-link"
                  onClick={() => handleTermClick(ancestor.id)}
                >
                  {ancestor.term}
                </button>
                <span className="breadcrumb-separator">›</span>
              </div>
            ))}
            <span className="current-term">{term.term}</span>
          </div>
        </div>
      )}
      
      <div className="term-short-definition">
        <MarkdownWithGlossary text={normalizeMarkdownText(term.shortDefinition)} />
      </div>
      
      <div className="term-full-definition">
        <h4>Detailed Explanation</h4>
        {/* Normalize the text from template literals before passing to Markdown */}
        <MarkdownWithGlossary text={normalizeMarkdownText(term.longDefinition)} />
      </div>
      
      {term.examples && term.examples.length > 0 && (
        <div className="term-examples">
          <h4>Examples</h4>
          <ul>
            {term.examples.map((example, index) => (
              <li key={index} className="example-item">
                <div className="maori-text"><MarkdownWithGlossary text={normalizeMarkdownText(example.maori)} /></div>
                <div className="english-text"><MarkdownWithGlossary text={normalizeMarkdownText(example.english)} /></div>
                <div className="explanation-text"><MarkdownWithGlossary text={normalizeMarkdownText(example.explanation)} /></div>
                
                {/* Add analyzer button if example has breakdown data */}
                {example.breakdown && (
                  <button 
                    className="analyze-btn"
                    onClick={() => openAnalyzerModal(example)}
                  >
                    Analyse this sentence
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Show child terms if this is a parent term */}
      {term.isParent && childTerms.length > 0 && (
        <div className="child-terms">
          <h4>{term.categoryTitle || 'Subtypes'}</h4>
          <div className="child-terms-list">
            {childTerms.map((childTerm) => (
              <button 
                key={childTerm.id}
                className="child-term-btn"
                onClick={() => handleTermClick(childTerm.id)}
              >
                {childTerm.term} ({childTerm.maoriTerm})
              </button>
            ))}
          </div>
        </div>
      )}
      
      {term.relatedTerms && term.relatedTerms.length > 0 && (
        <div className="related-terms">
          <h4>Related Terms</h4>
          <div className="related-terms-list">
            {term.relatedTerms.map((relatedTermId, index) => (
              <button 
                key={index}
                className="related-term-btn"
                onClick={() => handleTermClick(relatedTermId)}
              >
                {relatedTermId.split('-').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Render the modal when needed */}
      {analyzerModalOpen && selectedExample && (
        <SentenceAnalyzerModal
          isOpen={analyzerModalOpen}
          onClose={closeAnalyzerModal}
          sentence={selectedExample.maori}
          translation={selectedExample.english}
          breakdown={selectedExample.breakdown}
        />
      )}
    </div>
  );
};

export default GlossaryTermDetail;