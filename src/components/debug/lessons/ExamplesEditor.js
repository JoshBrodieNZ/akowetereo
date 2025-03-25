import React, { useState } from 'react';
import BreakdownEditor from './BreakdownEditor';
import './ExamplesEditor.css';

const ExamplesEditor = ({ examples = [], onExamplesChange }) => {
  const [expandedExamples, setExpandedExamples] = useState({});
  
  // Handle adding a new example
  const handleAddExample = () => {
    const newExample = {
      sentence: 'New example sentence.',
      translation: 'English translation.',
      breakdown: {
        sentence: [],
        clause: [],
        phrase: [],
        word: []
      }
    };
    
    const updatedExamples = [...examples, newExample];
    
    // Automatically expand the new example
    setExpandedExamples({
      ...expandedExamples,
      [examples.length]: true
    });
    
    onExamplesChange(updatedExamples);
  };
  
  // Handle deleting an example
  const handleDeleteExample = (index, event) => {
    event.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this example?')) {
      const updatedExamples = [...examples];
      updatedExamples.splice(index, 1);
      
      // Update expanded examples state
      const newExpandedExamples = {};
      Object.keys(expandedExamples).forEach(exampleIndex => {
        const numIndex = parseInt(exampleIndex, 10);
        if (numIndex < index) {
          newExpandedExamples[numIndex] = expandedExamples[numIndex];
        } else if (numIndex > index) {
          newExpandedExamples[numIndex - 1] = expandedExamples[numIndex];
        }
      });
      
      setExpandedExamples(newExpandedExamples);
      onExamplesChange(updatedExamples);
    }
  };
  
  // Toggle example expansion
  const toggleExample = (index) => {
    setExpandedExamples({
      ...expandedExamples,
      [index]: !expandedExamples[index]
    });
  };
  
  // Handle changes to example fields
  const handleExampleChange = (index, field, value) => {
    const updatedExamples = [...examples];
    updatedExamples[index] = {
      ...updatedExamples[index],
      [field]: value
    };
    
    onExamplesChange(updatedExamples);
  };
  
  // Handle changes to the breakdown
  const handleBreakdownChange = (exampleIndex, level, breakdownData) => {
    const updatedExamples = [...examples];
    
    // Initialize breakdown if it doesn't exist
    if (!updatedExamples[exampleIndex].breakdown) {
      updatedExamples[exampleIndex].breakdown = {
        sentence: [],
        clause: [],
        phrase: [],
        word: []
      };
    }
    
    // Update the breakdown for the specific level
    updatedExamples[exampleIndex].breakdown = {
      ...updatedExamples[exampleIndex].breakdown,
      [level]: breakdownData
    };
    
    onExamplesChange(updatedExamples);
  };
  
  // If no examples, show just the add button
  if (examples.length === 0) {
    return (
      <div className="examples-editor empty">
        <h4>Examples</h4>
        <p>No examples yet. Add an example to get started.</p>
        <button onClick={handleAddExample} className="add-example-btn">Add Example</button>
      </div>
    );
  }
  
  return (
    <div className="examples-editor">
      <div className="examples-header">
        <h4>Examples ({examples.length})</h4>
        <button onClick={handleAddExample} className="add-example-btn">Add Example</button>
      </div>
      
      {examples.map((example, index) => (
        <div key={index} className="example-item">
          <div 
            className="example-header" 
            onClick={() => toggleExample(index)}
          >
            <h5>Example {index + 1}: {example.sentence || 'New example'}</h5>
            <button 
              onClick={(e) => handleDeleteExample(index, e)} 
              className="delete-example-btn"
            >
              Delete
            </button>
          </div>
          
          {expandedExamples[index] && (
            <div className="example-content">
              <div className="form-group">
                <label>Sentence (Māori)</label>
                <input 
                  type="text" 
                  value={example.sentence || ''} 
                  onChange={(e) => handleExampleChange(index, 'sentence', e.target.value)}
                  placeholder="Enter the example sentence in Māori"
                />
              </div>
              
              <div className="form-group">
                <label>Translation (English)</label>
                <input 
                  type="text" 
                  value={example.translation || ''} 
                  onChange={(e) => handleExampleChange(index, 'translation', e.target.value)}
                  placeholder="Enter the English translation"
                />
              </div>
              
              <div className="example-note-field">
                <label>
                  <input 
                    type="checkbox" 
                    checked={!!example.note} 
                    onChange={(e) => {
                      if (e.target.checked && !example.note) {
                        handleExampleChange(index, 'note', '');
                      } else if (!e.target.checked && example.note !== undefined) {
                        // Create a new example object without the note property
                        const { note, ...exampleWithoutNote } = example;
                        const updatedExamples = [...examples];
                        updatedExamples[index] = exampleWithoutNote;
                        onExamplesChange(updatedExamples);
                      }
                    }}
                  />
                  Include a note
                </label>
                
                {example.note !== undefined && (
                  <textarea 
                    value={example.note} 
                    onChange={(e) => handleExampleChange(index, 'note', e.target.value)}
                    placeholder="Optional note about this example"
                    rows={2}
                  />
                )}
              </div>
              
              <div className="breakdown-editor-container">
                <h5>Sentence Breakdown</h5>
                <p className="editor-tip">
                  Create a breakdown for each level of language analysis. Break down 
                  the example into its component parts for each level.
                </p>
                
                <BreakdownEditor 
                  level="sentence"
                  title="Sentence Level"
                  breakdownData={example.breakdown?.sentence || []}
                  onBreakdownChange={(data) => handleBreakdownChange(index, 'sentence', data)}
                />
                
                <BreakdownEditor 
                  level="clause"
                  title="Clause Level"
                  breakdownData={example.breakdown?.clause || []}
                  onBreakdownChange={(data) => handleBreakdownChange(index, 'clause', data)}
                />
                
                <BreakdownEditor 
                  level="phrase"
                  title="Phrase Level"
                  breakdownData={example.breakdown?.phrase || []}
                  onBreakdownChange={(data) => handleBreakdownChange(index, 'phrase', data)}
                  includeStructure={true}
                />
                
                <BreakdownEditor 
                  level="word"
                  title="Word Level"
                  breakdownData={example.breakdown?.word || []}
                  onBreakdownChange={(data) => handleBreakdownChange(index, 'word', data)}
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ExamplesEditor;