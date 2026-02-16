import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGlossary from '../../hooks/useGlossary';
import { useDebug } from '../../contexts/DebugContext';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import { getChildTerms, getAncestorPath, isParentTerm } from '../../data/glossary';
import SentenceAnalyzerModal from '../lessons/SentenceAnalyzerModal';
import SentenceHighlighter from '../lessons/SentenceHighlighter';
import ElementContainer from '../shared/elements/ElementContainer';
import { isOldFormatTerm, migrateGlossaryTerm } from '../../utils/migration/glossaryMigration';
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
  const { openGlossary, closeGlossary, terms } = useGlossary(); // Get terms from context
  const isDebugMode = useDebug();
  const navigate = useNavigate();

  // Add state for the analyzer modal
  const [analyzerModalOpen, setAnalyzerModalOpen] = useState(false);
  const [selectedExample, setSelectedExample] = useState(null);

  if (!term) return null;

  // Get child terms using the centralized hierarchy, passing the terms list
  const childTerms = isParentTerm(term.id) ? getChildTerms(term.id, terms) : [];

  // Get the full ancestor path using the centralized hierarchy, passing the terms list
  const ancestorPath = getAncestorPath(term.id, terms).filter(Boolean); // Filter out undefined ancestors

  // Convert old format term to new format if needed
  const displayTerm = isOldFormatTerm(term) ? migrateGlossaryTerm(term) : term;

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
  // Function to render legacy format content
  const renderLegacyContent = () => {
    return (
      <>
        <div className="term-full-definition">
          <h4>Detailed Explanation</h4>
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

                  {/* Updated to work with the modal system */}
                  {example.breakdown && (
                    <SentenceHighlighter
                      sentence={example.maori}
                      translation={example.english}
                      breakdown={example.breakdown}
                      onOpenModal={openAnalyzerModal}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </>
    );
  };

  // Function to render new format content with flexible elements
  const renderFlexibleContent = () => {
    // Get examples with breakdowns for analyzer buttons    
    return (
      <div className="term-flexible-content">
        {displayTerm.elements.map((element, index) => (
          <div key={index} className="glossary-element">
            <ElementContainer
              element={element}
              contextClass="glossary-element"
              onOpenModal={openAnalyzerModal}
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="glossary-term-detail">
      <div className="term-header-container">
        <h3 className="term-header">{displayTerm.term}</h3>
        {(() => {
          const hasStub = displayTerm.elements?.some(e => e.type === 'stub');
          const hasResearch = displayTerm.elements?.some(e => e.type === 'research');
          const isUnvalidated = displayTerm.validated !== true;

          return (
            <>
              {hasResearch && <div className="research-term-badge">Research</div>}
              {hasStub && <div className="stub-term-badge">Stub</div>}
              {isUnvalidated && <div className="unvalidated-term-badge">Placeholder Content</div>}
            </>
          );
        })()}
      </div>
      <div className="term-subheader-actions">
        <p className="term-maori-name">{displayTerm.maoriTerm}</p>
        <div className="term-action-buttons">
          <button 
            className="term-copy-link-btn"
            onClick={() => {
              // Construct the correct URL for this specific term
              const baseUrl = window.location.href.split('#')[0]; // Base URL without hash
              const termUrl = `${baseUrl}#/grammar/${displayTerm.id}`;
              
              navigator.clipboard.writeText(termUrl).then(() => {
                // Just use a simple alert or toast if we had one, for now button text feedback
                // But since we can't easily add state for just this button inside map without component extraction
                // We'll rely on the existing sidebar feedback mechanism or add local state if needed
                // Adding local state for feedback:
                const btn = document.activeElement;
                if (btn) {
                  const originalText = btn.innerText;
                  btn.innerText = "Copied!";
                  setTimeout(() => {
                    btn.innerText = originalText;
                  }, 2000);
                }
              });
            }}
            title="Copy direct link to this term"
          >
            Copy Link
          </button>
          {isDebugMode && (
            <button
              className="term-edit-btn"
              onClick={() => {
                // Close the sidebar and navigate to debug grammar editor
                closeGlossary();
                navigate(`/debug/grammar?term=${displayTerm.id}`);
              }}
              title="Edit this term in debug editor"
            >
              Edit
            </button>
          )}
        </div>
      </div>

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
            <span className="current-term">{displayTerm.term}</span>
          </div>
        </div>
      )}

      <div className="term-short-definition">
        <MarkdownWithGlossary text={normalizeMarkdownText(displayTerm.shortDefinition)} />
      </div>

      {/* Render content based on format */}
      {displayTerm.elements ? renderFlexibleContent() : renderLegacyContent()}

      {/* Show child terms if this is a parent term */}
      {childTerms.length > 0 && (
        <div className="child-terms">
          <h4>{displayTerm.categoryTitle || 'Subtypes'}</h4>
          <div className="child-terms-list">
            {childTerms.map((childTerm) => (
              <button
                key={childTerm.id}
                className="child-term-btn"
                onClick={() => handleTermClick(childTerm.id)}
              >
                {childTerm.term}{childTerm.maoriTerm ? ` (${childTerm.maoriTerm})` : ''}
              </button>
            ))}
          </div>
        </div>
      )}

      {displayTerm.relatedTerms && displayTerm.relatedTerms.length > 0 && (
        <div className="related-terms">
          <h4>Related Terms</h4>
          <div className="related-terms-list">
            {displayTerm.relatedTerms.map((relatedTermId, index) => (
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