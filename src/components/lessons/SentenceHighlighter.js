import React, { useState, useEffect } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './SentenceHighlighter.css';

/**
 * SentenceHighlighter
 * 
 * An interactive component that enables users to analyze and break down
 * te reo Māori sentences at different grammatical levels. This is a core
 * feature of the application that allows learners to understand sentence
 * structure through interactive exploration.
 * 
 * The component has two states:
 * 1. Collapsed - Shows just an "Analyse this sentence" button
 * 2. Expanded - Shows the full analysis interface with level selection
 * 
 * The analysis interface allows users to:
 * - Select a grammatical level (sentence, clause, phrase, word)
 * - Click on elements within the sentence to see explanations
 * - View phrase structure for phrase-level elements
 * 
 * Props:
 * - sentence: The te reo Māori sentence to analyze
 * - translation: The English translation of the sentence
 * - breakdown: Object containing the grammatical breakdown at different levels
 *   with the structure: { sentence: [...], clause: [...], phrase: [...], word: [...] }
 *   where each array contains objects with { text, explanation, translation }
 * - onOpenModal: Optional callback to open the analyzer in a modal view
 * - alwaysExpanded: Optional flag to force the analyzer to always be expanded (used in modal)
 */
const SentenceHighlighter = ({ 
  sentence, 
  translation, 
  breakdown, 
  onOpenModal,
  alwaysExpanded = false 
}) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedElement, setSelectedElement] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [isExpanded, setIsExpanded] = useState(alwaysExpanded);
  
  // Define all possible grammatical analysis levels in order of granularity
  // from the broadest (sentence) to the most specific (word)
  const allLevels = [
    { id: 'sentence', label: 'Sentence' },
    { id: 'clause', label: 'Clause' },
    { id: 'phrase', label: 'Phrase' },
    { id: 'word', label: 'Word' }
  ];
  
  // Filter to only include levels that exist in the breakdown data
  // This prevents showing options for levels where no data exists
  // and adapts the UI to the available content for each sentence
  const availableLevels = allLevels.filter(level => 
    breakdown && breakdown[level.id] && breakdown[level.id].length > 0
  );
  
  /**
   * Reset component state when the sentence changes
   * This ensures each new sentence starts in collapsed state
   * and clears any previous selections
   */
  useEffect(() => {
    // Reset expanded state when sentence changes (unless alwaysExpanded is true)
    if (!alwaysExpanded) {
      setIsExpanded(false);
    }
    setSelectedLevel(null);
    setSelectedElement(null);
    setShowBreakdown(false);
  }, [sentence, alwaysExpanded]); // Depend on sentence and alwaysExpanded
  
  /**
   * Set default selections when the component is expanded
   * This provides a better UX by automatically selecting the first
   * level and element instead of requiring user to make initial selections
   */
  useEffect(() => {
    if (isExpanded && breakdown && availableLevels.length > 0) {
      // Only set defaults if no level is currently selected
      if (!selectedLevel) {
        // Default to the first available level (usually 'sentence')
        const defaultLevel = availableLevels[0].id;
        setSelectedLevel(defaultLevel);
        
        // Default to the first element of that level if available
        if (breakdown[defaultLevel] && breakdown[defaultLevel].length > 0) {
          setSelectedElement(breakdown[defaultLevel][0]);
          setShowBreakdown(true);
        }
      }
    }
    // We depend on isExpanded and availableLevels to set initial defaults
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded, availableLevels.length]);
  
  /**
   * Handles changing the selected grammatical analysis level
   * @param {string} levelId - ID of the level to switch to (e.g., 'sentence', 'phrase')
   */
  const handleLevelChange = (levelId) => {
    setSelectedLevel(levelId);
    
    // Auto-select the first element of the newly selected level for better UX
    // This prevents the user from having to make two selections
    if (breakdown && breakdown[levelId] && breakdown[levelId].length > 0) {
      setSelectedElement(breakdown[levelId][0]);
      setShowBreakdown(true);
    } else {
      // If no elements exist for this level, clear the selection
      setSelectedElement(null);
      setShowBreakdown(false);
    }
  };
  
  /**
   * Handles selection of a specific element within the current level
   * @param {Object} element - The grammatical element object that was clicked
   */
  const handleElementClick = (element) => {
    setSelectedElement(element);
    setShowBreakdown(true);
  };
  
  /**
   * Renders the explanation for the currently selected element
   * @returns {JSX.Element|null} The explanation component or null if nothing selected
   */
  const renderBreakdown = () => {
    if (!showBreakdown || !selectedElement) return null;
    
    return (
      <div className="breakdown-explanation">
        <p>{selectedElement.explanation}</p>
      </div>
    );
  };
  
  // Handle opening in modal view when the expand button is clicked
  const handleOpenModal = () => {
    if (onOpenModal) {
      onOpenModal({
        sentence,
        translation,
        breakdown
      });
    }
  };
  
  // If there's no breakdown information, return null so the parent can handle rendering
  // This allows the parent component to fallback to a simple display for sentences without analysis
  if (!breakdown || availableLevels.length === 0) {
    return null;
  }
  
  // In collapsed state, just render the analyze button
  if (!isExpanded) {
    return (
      <div className="sentence-highlighter collapsed">
        <button 
          className="expand-btn" 
          onClick={() => setIsExpanded(true)}
        >
          Analyse this sentence
        </button>
      </div>
    );
  }
  
  // When expanded, render the full analyzer
  return (
    <div className="sentence-highlighter expanded">
        <div className="analyser-container">
          <div className="analyzer-header">
            <div className="level-selector">
              <p>Select a level to analyse:</p>
              <div className="level-buttons">
                {availableLevels.map(level => (
                  <button
                    key={level.id}
                    className={`level-btn ${selectedLevel === level.id ? 'active' : ''}`}
                    onClick={() => handleLevelChange(level.id)}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Add expand to modal button if there's a callback */}
            {onOpenModal && (
              <button 
                className="modal-expand-btn" 
                onClick={handleOpenModal}
                title="Open in full screen"
              >
                <span className="expand-icon">⤢</span>
              </button>
            )}
          </div>
          
          {selectedLevel && (
            <div className="sentence-container">
              <div className="elements-container">
                {breakdown[selectedLevel].map((element, index) => (
                  <span 
                    key={index}
                    className={`element ${selectedElement === element ? 'selected' : ''}`}
                    onClick={() => handleElementClick(element)}
                  >
                    {element.text}
                  </span>
                ))}
              </div>
              
              {selectedElement && (
                <>
                  <p className="selected-translation">
                    <strong>{selectedElement.text}<br/></strong> {selectedElement.translation}
                  </p>
                  
                  {/* Show phrase structure if this is a phrase level and it has structure data */}
                  {selectedLevel === 'phrase' && selectedElement.structure && (
                    <div className="phrase-structure">
                      <h4>Phrase Structure:</h4>
                      <div className="phrase-parts">
                        {selectedElement.structure.preposed && (
                          <div className="phrase-part preposed-periphery">
                            <span className="part-label">Preposed periphery</span>
                            <span className="part-text">{selectedElement.structure.preposed}</span>
                          </div>
                        )}
                        {selectedElement.structure.nucleus && (
                          <div className="phrase-part nucleus">
                            <span className="part-label">Nucleus</span>
                            <span className="part-text">{selectedElement.structure.nucleus}</span>
                          </div>
                        )}
                        {selectedElement.structure.postposed && (
                          <div className="phrase-part postposed-periphery">
                            <span className="part-label">Postposed periphery</span>
                            <span className="part-text">{selectedElement.structure.postposed}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="breakdown-explanation">
                    <MarkdownWithGlossary text={selectedElement.explanation} />
                  </div>
                </>
              )}
            </div>
          )}
          
          {selectedLevel && !selectedElement && (
            <p className="instruction">Click on a highlighted element to see its explanation.</p>
          )}
          
          {/* Only show hide button if not alwaysExpanded */}
          {!alwaysExpanded && (
            <button 
              className="collapse-btn" 
              onClick={() => setIsExpanded(false)}
            >
              Hide analysis
            </button>
          )}
        </div>
    </div>
  );
};

export default SentenceHighlighter;