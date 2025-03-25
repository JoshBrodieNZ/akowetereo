import React, { useState } from 'react';
import './GrammarExampleBreakdownEditor.css';

const GrammarExampleBreakdownEditor = ({ breakdown, onBreakdownChange }) => {
  const [activeLevel, setActiveLevel] = useState('sentence');
  
  // Initialize breakdown if it doesn't exist
  const currentBreakdown = breakdown || {
    sentence: [],
    clause: [],
    phrase: [],
    word: []
  };
  
  // Add a new breakdown element to the current level
  const handleAddElement = () => {
    const newElement = {
      text: '',
      explanation: '',
      translation: ''
    };
    
    // For phrase level, include structure
    if (activeLevel === 'phrase') {
      newElement.structure = {
        preposed: '',
        nucleus: '',
        postposed: null
      };
    }
    
    // Add the new element to the current level
    const updatedBreakdown = {
      ...currentBreakdown,
      [activeLevel]: [...(currentBreakdown[activeLevel] || []), newElement]
    };
    
    onBreakdownChange(updatedBreakdown);
  };
  
  // Update a breakdown element
  const handleUpdateElement = (index, field, value) => {
    const updatedElements = [...(currentBreakdown[activeLevel] || [])];
    
    // Handle nested structure fields for phrase level
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      updatedElements[index] = {
        ...updatedElements[index],
        [parent]: {
          ...(updatedElements[index][parent] || {}),
          [child]: value
        }
      };
    } else {
      // Handle regular fields
      updatedElements[index] = {
        ...updatedElements[index],
        [field]: value
      };
    }
    
    const updatedBreakdown = {
      ...currentBreakdown,
      [activeLevel]: updatedElements
    };
    
    onBreakdownChange(updatedBreakdown);
  };
  
  // Remove a breakdown element
  const handleDeleteElement = (index) => {
    const updatedElements = [...(currentBreakdown[activeLevel] || [])];
    updatedElements.splice(index, 1);
    
    const updatedBreakdown = {
      ...currentBreakdown,
      [activeLevel]: updatedElements
    };
    
    onBreakdownChange(updatedBreakdown);
  };
  
  // Render the editor for the current level
  const renderLevelEditor = () => {
    const elements = currentBreakdown[activeLevel] || [];
    
    return (
      <div className="level-editor">
        <div className="level-controls">
          <h4>{capitalizeFirstLetter(activeLevel)} Level Breakdown</h4>
          <button 
            onClick={handleAddElement}
            className="add-element-btn"
          >
            Add {capitalizeFirstLetter(activeLevel)} Element
          </button>
        </div>
        
        {elements.length === 0 ? (
          <div className="no-elements">
            <p>No breakdown elements at this level. Add some to analyze the example sentence.</p>
          </div>
        ) : (
          <div className="elements-list">
            {elements.map((element, index) => (
              <div key={index} className="breakdown-element">
                <div className="element-header">
                  <h5>Element {index + 1}</h5>
                  <button 
                    onClick={() => handleDeleteElement(index)}
                    className="delete-element-btn"
                  >
                    Delete
                  </button>
                </div>
                
                <div className="form-group">
                  <label>Text</label>
                  <input 
                    type="text" 
                    value={element.text || ''} 
                    onChange={(e) => handleUpdateElement(index, 'text', e.target.value)}
                    placeholder={`Part of the example sentence (${activeLevel} level)`}
                  />
                </div>
                
                <div className="form-group">
                  <label>Translation</label>
                  <input 
                    type="text" 
                    value={element.translation || ''} 
                    onChange={(e) => handleUpdateElement(index, 'translation', e.target.value)}
                    placeholder="English translation of this part"
                  />
                </div>
                
                <div className="form-group">
                  <label>Explanation</label>
                  <textarea 
                    value={element.explanation || ''} 
                    onChange={(e) => handleUpdateElement(index, 'explanation', e.target.value)}
                    placeholder={`Explanation of this ${activeLevel}`}
                    rows={3}
                  />
                </div>
                
                {/* Structure fields for phrase level only */}
                {activeLevel === 'phrase' && element.structure && (
                  <div className="phrase-structure">
                    <h6>Phrase Structure</h6>
                    <div className="structure-fields">
                      <div className="form-group">
                        <label>Preposed</label>
                        <input 
                          type="text" 
                          value={element.structure.preposed || ''} 
                          onChange={(e) => handleUpdateElement(index, 'structure.preposed', e.target.value)}
                          placeholder="Words before nucleus"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label>Nucleus</label>
                        <input 
                          type="text" 
                          value={element.structure.nucleus || ''} 
                          onChange={(e) => handleUpdateElement(index, 'structure.nucleus', e.target.value)}
                          placeholder="Central part"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label>Postposed</label>
                        <input 
                          type="text" 
                          value={element.structure.postposed || ''} 
                          onChange={(e) => handleUpdateElement(index, 'structure.postposed', e.target.value)}
                          placeholder="Words after nucleus"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };
  
  // Helper to capitalize the first letter
  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  
  return (
    <div className="grammar-example-breakdown-editor">
      <div className="breakdown-levels">
        <button 
          className={`level-btn ${activeLevel === 'sentence' ? 'active' : ''}`}
          onClick={() => setActiveLevel('sentence')}
        >
          Sentence
        </button>
        <button 
          className={`level-btn ${activeLevel === 'clause' ? 'active' : ''}`}
          onClick={() => setActiveLevel('clause')}
        >
          Clause
        </button>
        <button 
          className={`level-btn ${activeLevel === 'phrase' ? 'active' : ''}`}
          onClick={() => setActiveLevel('phrase')}
        >
          Phrase
        </button>
        <button 
          className={`level-btn ${activeLevel === 'word' ? 'active' : ''}`}
          onClick={() => setActiveLevel('word')}
        >
          Word
        </button>
      </div>
      
      {renderLevelEditor()}
    </div>
  );
};

export default GrammarExampleBreakdownEditor;