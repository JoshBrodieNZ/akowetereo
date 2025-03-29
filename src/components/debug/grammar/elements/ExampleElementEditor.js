import React, { useState } from 'react';
import GrammarExampleBreakdownEditor from '../GrammarExampleBreakdownEditor';

/**
 * ExampleElementEditor - Component for editing example elements in grammar terms
 * 
 * @param {Object} props
 * @param {Object} props.element - The example element to edit
 * @param {Function} props.onChange - Callback for when element is updated
 * @returns {JSX.Element} - Rendered example element editor
 */
const ExampleElementEditor = ({ element, onChange }) => {
  const [showBreakdown, setShowBreakdown] = useState(!!element.breakdown);
  
  // Update a field in the example
  const handleFieldChange = (field, value) => {
    onChange({
      ...element,
      [field]: value
    });
  };
  
  // Toggle the breakdown section
  const handleToggleBreakdown = () => {
    if (showBreakdown) {
      // Remove breakdown if it exists
      const { breakdown, ...elementWithoutBreakdown } = element;
      onChange(elementWithoutBreakdown);
      setShowBreakdown(false);
    } else {
      // Add empty breakdown structure
      onChange({
        ...element,
        breakdown: {
          sentence: [],
          clause: [],
          phrase: [],
          word: []
        }
      });
      setShowBreakdown(true);
    }
  };
  
  // Update the breakdown data
  const handleBreakdownChange = (breakdownData) => {
    onChange({
      ...element,
      breakdown: breakdownData
    });
  };
  
  return (
    <div className="example-element-editor">
      <div className="form-group">
        <label>Te Reo Māori Text</label>
        <input 
          type="text"
          value={element.maori || ''}
          onChange={(e) => handleFieldChange('maori', e.target.value)}
          placeholder="Example sentence in te reo Māori"
        />
      </div>
      
      <div className="form-group">
        <label>English Translation</label>
        <input 
          type="text"
          value={element.english || ''}
          onChange={(e) => handleFieldChange('english', e.target.value)}
          placeholder="English translation of the example"
        />
      </div>
      
      <div className="form-group">
        <label>Explanation</label>
        <textarea 
          value={element.explanation || ''}
          onChange={(e) => handleFieldChange('explanation', e.target.value)}
          placeholder="Explanation of how this example demonstrates the grammar concept"
          rows={3}
        />
      </div>
      
      <div className="breakdown-toggle">
        <label>
          <input
            type="checkbox"
            checked={showBreakdown}
            onChange={handleToggleBreakdown}
          />
          Enable sentence analyzer for this example
        </label>
      </div>
      
      {showBreakdown && element.breakdown && (
        <div className="breakdown-editor-container">
          <GrammarExampleBreakdownEditor
            breakdown={element.breakdown}
            onBreakdownChange={handleBreakdownChange}
          />
        </div>
      )}
    </div>
  );
};

export default ExampleElementEditor;