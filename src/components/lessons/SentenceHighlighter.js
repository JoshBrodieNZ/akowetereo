import React, { useState, useEffect } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './SentenceHighlighter.css';

const SentenceHighlighter = ({ sentence, translation, breakdown }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedElement, setSelectedElement] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Define all possible levels
  const allLevels = [
    { id: 'sentence', label: 'Sentence' },
    { id: 'clause', label: 'Clause' },
    { id: 'phrase', label: 'Phrase' },
    { id: 'word', label: 'Word' }
  ];
  
  // Filter to only include levels that exist in the breakdown
  const availableLevels = allLevels.filter(level => 
    breakdown && breakdown[level.id] && breakdown[level.id].length > 0
  );
  
  // Reset expanded state and other states when the sentence changes
  useEffect(() => {
    // Reset expanded state when sentence changes
    setIsExpanded(false);
    setSelectedLevel(null);
    setSelectedElement(null);
    setShowBreakdown(false);
  }, [sentence]); // Only run when the sentence changes
  
  // Set default selections when expanded
  useEffect(() => {
    if (isExpanded && breakdown && availableLevels.length > 0) {
      // Only set defaults if no level is currently selected
      if (!selectedLevel) {
        // Default to the first available level
        const defaultLevel = availableLevels[0].id;
        setSelectedLevel(defaultLevel);
        
        // Default to the first element of that level if available
        if (breakdown[defaultLevel] && breakdown[defaultLevel].length > 0) {
          setSelectedElement(breakdown[defaultLevel][0]);
          setShowBreakdown(true);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded]); // Only run when expanded state changes
  
  const handleLevelChange = (levelId) => {
    setSelectedLevel(levelId);
    
    // Auto-select the first element of the newly selected level
    if (breakdown && breakdown[levelId] && breakdown[levelId].length > 0) {
      setSelectedElement(breakdown[levelId][0]);
      setShowBreakdown(true);
    } else {
      setSelectedElement(null);
      setShowBreakdown(false);
    }
  };
  
  const handleElementClick = (element) => {
    setSelectedElement(element);
    setShowBreakdown(true);
  };
  
  // Render explanation for selected element
  const renderBreakdown = () => {
    if (!showBreakdown || !selectedElement) return null;
    
    return (
      <div className="breakdown-explanation">
        <p>{selectedElement.explanation}</p>
      </div>
    );
  };
  
  // If there's no breakdown information, return null so the parent can handle rendering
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
          
          <button 
            className="collapse-btn" 
            onClick={() => setIsExpanded(false)}
          >
            Hide analysis
          </button>
        </div>
    </div>
  );
};

export default SentenceHighlighter;