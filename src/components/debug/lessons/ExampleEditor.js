import React, { useState } from 'react';
import RichTextEditor from '../../common/RichTextEditor/RichTextEditor';
// For now, we'll use a placeholder for BreakdownEditor
// TODO: Implement a full BreakdownEditor component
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
  
  // Get a default breakdown structure if needed
  const getDefaultBreakdown = () => {
    return {
      sentence: [],
      clause: [],
      phrase: [],
      word: []
    };
  };
  
  // Handle changes to example fields
  const handleFieldChange = (field, value) => {
    onExampleChange({
      ...example,
      [field]: value
    });
  };
  
  // Handle changes to the breakdown structure
  const handleBreakdownChange = (updatedBreakdown) => {
    onExampleChange({
      ...example,
      breakdown: updatedBreakdown
    });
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
          <div className="breakdown-editor-placeholder">
            <p>The breakdown editor is currently in development.</p>
            <p>You can still edit breakdowns directly in the lesson JSON or use the debugger's code viewer.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExampleEditor;