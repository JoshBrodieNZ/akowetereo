import React, { useState, useEffect } from 'react';
import './SentenceHighlighter.css';

const SentenceHighlighter = ({ sentence, translation, breakdown }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedElement, setSelectedElement] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  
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
  
  // Reset selected level and element when the example changes
  useEffect(() => {
    // Reset state when sentence changes (new example)
    setSelectedLevel(null);
    setSelectedElement(null);
    setShowBreakdown(false);
  }, [sentence, breakdown]); // Dependency array includes sentence and breakdown
  
  const handleLevelChange = (levelId) => {
    setSelectedLevel(levelId);
    setSelectedElement(null);
    setShowBreakdown(false);
  };
  
  const handleElementClick = (element) => {
    setSelectedElement(element);
    setShowBreakdown(true);
  };
  
  // Function to render elements based on selected level
  const renderElements = () => {
    if (!selectedLevel || !breakdown || !breakdown[selectedLevel]) {
      return <p className="sentence-text">{sentence}</p>;
    }
    
    return (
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
    );
  };
  
  // Render explanation for selected element
  const renderBreakdown = () => {
    if (!showBreakdown || !selectedElement) return null;
    
    return (
      <div className="breakdown-explanation">
        <h4>{selectedElement.label || 'Explanation'}</h4>
        <p>{selectedElement.explanation}</p>
        {selectedElement.translation && (
          <p className="breakdown-translation">
            <strong>Translation:</strong> {selectedElement.translation}
          </p>
        )}
      </div>
    );
  };
  
  return (
    <div className="sentence-highlighter">
      {availableLevels.length > 0 ? (
        <>
          <div className="level-selector">
            <p>Select a level to analyze:</p>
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
          
          <div className="sentence-container">
            {renderElements()}
            <p className="sentence-translation">
              <strong>Translation:</strong> {translation}
            </p>
          </div>
          
          {renderBreakdown()}
          
          {!selectedLevel && (
            <p className="instruction">Select a level to break down the sentence.</p>
          )}
          
          {selectedLevel && !selectedElement && (
            <p className="instruction">Click on a highlighted element to see its explanation.</p>
          )}
        </>
      ) : (
        // Simple display when no breakdown is available
        <div className="simple-sentence">
          <p className="sentence-text">{sentence}</p>
          <p className="sentence-translation">
            <strong>Translation:</strong> {translation}
          </p>
        </div>
      )}
    </div>
  );
};

export default SentenceHighlighter;