import React, { useState } from 'react';
import RichTextEditor from '../../common/RichTextEditor/RichTextEditor';
import BreakdownEditor from './BreakdownEditor';
import './ExampleEditor.css';

/**
 * ExampleEditor - Component for editing an example element
 * 
 * @param {Object} props
 * @param {Object} props.example - The example element being edited
 * @param {Function} props.onExampleChange - Callback when example changes
 */
const ExampleEditor = ({ example, onExampleChange }) => {
  const [showBreakdownEditor, setShowBreakdownEditor] = useState(false);
  
  // Handle changes to example fields
  const handleFieldChange = (field, value) => {
    onExampleChange({
      ...example,
      [field]: value
    });
  };

  // Ensure breakdown object exists
  const breakdown = example.breakdown || {
    sentence: [],
    clause: [],
    phrase: [],
    word: []
  };

  const handleBreakdownChange = (level, data) => {
    const updatedBreakdown = {
      ...breakdown,
      [level]: data
    };
    
    // We update the 'breakdown' field of the example object
    handleFieldChange('breakdown', updatedBreakdown);
  };
  
  return (
    <div className="example-editor">
      <div className="form-group">
        <label>Sentence (in te reo Māori)</label>
        <input 
          type="text" 
          value={example.sentence || ''} 
          onChange={(e) => handleFieldChange('sentence', e.target.value)}
          placeholder="Enter the example sentence in te reo Māori"
        />
      </div>
      
      <div className="form-group">
        <label>Translation (in English)</label>
        <input 
          type="text" 
          value={example.translation || ''} 
          onChange={(e) => handleFieldChange('translation', e.target.value)}
          placeholder="Enter the English translation of the sentence"
        />
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input 
            type="checkbox"
            checked={example.simpleLanguage || false}
            onChange={(e) => handleFieldChange('simpleLanguage', e.target.checked)}
          />
          Use Simple Language (Preceding/Following words vs Preposed/Postposed Periphery)
        </label>
      </div>
      
      <div className="form-group">
        <label>Note (optional, Markdown supported)</label>
        <RichTextEditor 
          value={example.note || ''} 
          onChange={(value) => handleFieldChange('note', value)}
          minHeight={100}
          placeholder="Optional note about this example"
        />
      </div>
      
      <div className="breakdown-section">
        <div className="breakdown-header">
          <h4>Sentence Breakdown</h4>
          <button 
            onClick={() => setShowBreakdownEditor(!showBreakdownEditor)} 
            className="toggle-btn"
          >
            {showBreakdownEditor ? 'Hide Breakdown Editor' : 'Show Breakdown Editor'}
          </button>
        </div>
        
        {showBreakdownEditor && (
          <div className="breakdown-editors-container">
            <BreakdownEditor 
              level="sentence"
              title="Sentence Level"
              breakdownData={breakdown.sentence || []}
              onBreakdownChange={(data) => handleBreakdownChange('sentence', data)}
            />
            
            <BreakdownEditor 
              level="clause"
              title="Clause Level"
              breakdownData={breakdown.clause || []}
              onBreakdownChange={(data) => handleBreakdownChange('clause', data)}
            />
            
            <BreakdownEditor 
              level="phrase"
              title="Phrase Level"
              breakdownData={breakdown.phrase || []}
              onBreakdownChange={(data) => handleBreakdownChange('phrase', data)}
              includeStructure={true}
            />
            
            <BreakdownEditor 
              level="word"
              title="Word Level"
              breakdownData={breakdown.word || []}
              onBreakdownChange={(data) => handleBreakdownChange('word', data)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ExampleEditor;