import React, { useState } from 'react';
import './BreakdownEditor.css';

const BreakdownEditor = ({ 
  level, 
  title, 
  breakdownData = [], 
  onBreakdownChange,
  includeStructure = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Add a new breakdown item
  const handleAddItem = () => {
    const newItem = {
      text: '',
      explanation: '',
      translation: ''
    };
    
    // Add structure object if this is a phrase level breakdown
    if (includeStructure) {
      newItem.structure = {
        preposed: '',
        nucleus: '',
        postposed: ''
      };
    }
    
    onBreakdownChange([...breakdownData, newItem]);
  };
  
  // Delete a breakdown item
  const handleDeleteItem = (index) => {
    const updatedData = [...breakdownData];
    updatedData.splice(index, 1);
    onBreakdownChange(updatedData);
  };
  
  // Update a breakdown item field
  const handleItemChange = (index, field, value) => {
    const updatedData = [...breakdownData];
    updatedData[index] = {
      ...updatedData[index],
      [field]: value
    };
    onBreakdownChange(updatedData);
  };
  
  // Update a structure field for phrase level
  const handleStructureChange = (index, field, value) => {
    const updatedData = [...breakdownData];
    updatedData[index] = {
      ...updatedData[index],
      structure: {
        ...updatedData[index].structure,
        [field]: value
      }
    };
    onBreakdownChange(updatedData);
  };
  
  return (
    <div className="breakdown-level-editor">
      <div 
        className="breakdown-level-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h5>{title} ({breakdownData.length} items)</h5>
        <span className="toggle-icon">{isExpanded ? '−' : '+'}</span>
      </div>
      
      {isExpanded && (
        <div className="breakdown-content">
          {breakdownData.length === 0 ? (
            <p className="no-items-message">No {level} breakdown items. Add one to get started.</p>
          ) : (
            breakdownData.map((item, index) => (
              <div key={index} className="breakdown-item">
                <div className="breakdown-item-header">
                  <h6>Item {index + 1}</h6>
                  <button 
                    onClick={() => handleDeleteItem(index)}
                    className="delete-item-btn"
                  >
                    Delete
                  </button>
                </div>
                
                <div className="form-group">
                  <label>Text</label>
                  <input 
                    type="text"
                    value={item.text || ''}
                    onChange={(e) => handleItemChange(index, 'text', e.target.value)}
                    placeholder={`Text segment at ${level} level`}
                  />
                </div>
                
                <div className="form-group">
                  <label>Explanation</label>
                  <textarea 
                    value={item.explanation || ''}
                    onChange={(e) => handleItemChange(index, 'explanation', e.target.value)}
                    placeholder={`Explanation of this ${level}`}
                    rows={3}
                  />
                </div>
                
                <div className="form-group">
                  <label>Translation</label>
                  <input 
                    type="text"
                    value={item.translation || ''}
                    onChange={(e) => handleItemChange(index, 'translation', e.target.value)}
                    placeholder="English translation"
                  />
                </div>
                
                {includeStructure && (
                  <div className="structure-fields">
                    <h6>Phrase Structure</h6>
                    <div className="structure-grid">
                      <div className="form-group">
                        <label>Preposed</label>
                        <input 
                          type="text"
                          value={item.structure?.preposed || ''}
                          onChange={(e) => handleStructureChange(index, 'preposed', e.target.value)}
                          placeholder="Elements before nucleus"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label>Nucleus</label>
                        <input 
                          type="text"
                          value={item.structure?.nucleus || ''}
                          onChange={(e) => handleStructureChange(index, 'nucleus', e.target.value)}
                          placeholder="Central element"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label>Postposed</label>
                        <input 
                          type="text"
                          value={item.structure?.postposed || ''}
                          onChange={(e) => handleStructureChange(index, 'postposed', e.target.value)}
                          placeholder="Elements after nucleus"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
          
          <div className="breakdown-actions">
            <button 
              onClick={handleAddItem}
              className="add-item-btn"
            >
              Add {level.charAt(0).toUpperCase() + level.slice(1)} Item
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BreakdownEditor;