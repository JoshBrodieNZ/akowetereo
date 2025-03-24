import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import useGlossary from '../../hooks/useGlossary';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import { getParentTerm, getChildTerms, getAncestorPath } from '../../data/glossary';
import SentenceHighlighter from '../lessons/SentenceHighlighter';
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
  
  // Function to handle ESC key press
  const handleEscKeyPress = (event) => {
    if (event.key === 'Escape') {
      closeAnalyzerModal();
    }
  };
  
  // Create a simpler modal component directly in this file
  const SentenceAnalyzerModal = ({ example, onClose }) => {
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [selectedElement, setSelectedElement] = useState(null);
    
    // Define all possible levels
    const availableLevels = ['sentence', 'clause', 'phrase', 'word'].filter(level => 
      example.breakdown && example.breakdown[level] && example.breakdown[level].length > 0
    );
    
    // Initialize with first level and element - ONLY ON FIRST RENDER
    useEffect(() => {
      if (availableLevels.length > 0) {
        // Set first available level
        setSelectedLevel(availableLevels[0]);
        
        // Set first element in that level
        if (example.breakdown[availableLevels[0]] && example.breakdown[availableLevels[0]].length > 0) {
          setSelectedElement(example.breakdown[availableLevels[0]][0]);
        }
      }
    }, []); // Empty dependency array = run only once on mount
    
    // Handle level change - exactly like SentenceHighlighter
    const handleLevelChange = (levelId) => {
      setSelectedLevel(levelId);
      
      // Auto-select the first element of the newly selected level
      if (example.breakdown && example.breakdown[levelId] && example.breakdown[levelId].length > 0) {
        setSelectedElement(example.breakdown[levelId][0]);
      } else {
        setSelectedElement(null);
      }
    };
    
    // Handle element selection
    const handleElementClick = (element) => {
      setSelectedElement(element);
    };
    
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div 
          className="modal-container" 
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            maxWidth: '800px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div 
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid #e1e1e1'
            }}
          >
            <h3 style={{ margin: 0, color: '#333' }}>Sentence Analysis</h3>
            <button 
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#666'
              }}
            >
              ×
            </button>
          </div>
          <div style={{ padding: '1.5rem' }}>
            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
              {example.maori}
            </p>
            <p style={{ color: '#555', fontStyle: 'italic', marginTop: 0 }}>
              {example.english}
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <div className="analyzer-custom-container">
                {/* Level selector */}
                <div className="level-selector">
                  <p>Select a level to analyse:</p>
                  <div className="level-buttons">
                    {availableLevels.map(level => (
                      <button
                        key={level}
                        className={`level-btn ${selectedLevel === level ? 'active' : ''}`}
                        onClick={() => handleLevelChange(level)}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Elements display */}
                {selectedLevel && (
                  <div 
                    className="elements-container"
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '1rem' }}
                  >
                    {example.breakdown[selectedLevel].map((element, index) => (
                      <span 
                        key={index}
                        className={`element ${selectedElement === element ? 'selected' : ''}`}
                        onClick={() => handleElementClick(element)}
                        style={{
                          cursor: 'pointer',
                          padding: '2px 4px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(76, 175, 80, 0.1)',
                          border: '1px solid rgba(76, 175, 80, 0.3)',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {element.text}
                      </span>
                    ))}
                  </div>
                )}
                
                {/* Explanation section */}
                {selectedElement && (
                  <div 
                    className="breakdown-explanation"
                    style={{
                      backgroundColor: '#f5f5f5',
                      padding: '12px',
                      borderRadius: '4px',
                      borderLeft: '4px solid #2196F3',
                      marginTop: '1rem',
                      lineHeight: '1.5'
                    }}
                  >
                    <p><strong>{selectedElement.text}</strong></p>
                    <p>{selectedElement.translation}</p>
                    <p>{selectedElement.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  const openAnalyzerModal = (example) => {
    setSelectedExample(example);
    setAnalyzerModalOpen(true);
    
    // Create a modal container if it doesn't exist
    if (!modalContainerRef.current) {
      modalContainerRef.current = document.createElement('div');
      modalContainerRef.current.id = 'sentence-analyzer-modal';
      document.body.appendChild(modalContainerRef.current);
    }
    
    // Render the self-contained modal component
    ReactDOM.render(
      <SentenceAnalyzerModal 
        example={example} 
        onClose={closeAnalyzerModal} 
      />, 
      modalContainerRef.current
    );
    
    // Add event listener for ESC key
    document.addEventListener('keydown', handleEscKeyPress);
    
    // Prevent scrolling the body
    document.body.style.overflow = 'hidden';
  };
  
  const closeAnalyzerModal = () => {
    setAnalyzerModalOpen(false);
    setSelectedExample(null);
    
    // Clean up React component if the modal container exists
    if (modalContainerRef.current) {
      ReactDOM.unmountComponentAtNode(modalContainerRef.current);
      document.body.removeChild(modalContainerRef.current);
      modalContainerRef.current = null;
    }
    
    // Remove event listener for ESC key
    document.removeEventListener('keydown', handleEscKeyPress);
    
    // Restore body scrolling
    document.body.style.overflow = 'auto';
  };
  
  return (
    <div className="glossary-term-detail">
      <h3 className="term-header">{term.term}</h3>
      <p className="term-maori-name">{term.maoriTerm}</p>
      
      {/* Show ancestor path if this term has one */}
      {ancestorPath.length > 0 && (
        <div className="ancestor-path">
          <div className="breadcrumb-trail">
            {ancestorPath.map((ancestor, index) => (
              <React.Fragment key={ancestor.id}>
                <button 
                  className="ancestor-link"
                  onClick={() => handleTermClick(ancestor.id)}
                >
                  {ancestor.term}
                </button>
                <span className="breadcrumb-separator">›</span>
              </React.Fragment>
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
      
      {/* No modal component here - we're creating it directly in the DOM */}
    </div>
  );
};

export default GlossaryTermDetail;