import React, { useState, useEffect } from 'react';
import RichTextEditor from '../../common/RichTextEditor/RichTextEditor';
import ExampleEditor from './ExampleEditor';
import InteractiveSentenceEditor from './InteractiveSentenceEditor';
import './ElementEditor.css';

/**
 * ElementEditor - Component for editing a single slide element in the new format
 * 
 * @param {Object} props
 * @param {Object} props.element - The element being edited
 * @param {Function} props.onElementChange - Callback when element changes
 * @param {Function} props.onDelete - Callback to delete this element
 * @param {Function} props.onMoveUp - Callback to move this element up
 * @param {Function} props.onMoveDown - Callback to move this element down
 * @param {boolean} props.canMoveUp - Whether element can be moved up
 * @param {boolean} props.canMoveDown - Whether element can be moved down
 */
const ElementEditor = ({ 
  element, 
  onElementChange, 
  onDelete, 
  onMoveUp, 
  onMoveDown, 
  canMoveUp, 
  canMoveDown 
}) => {
  // Handle changes to element fields
  const handleFieldChange = (field, value) => {
    const updatedElement = {
      ...element,
      [field]: value
    };
    
    // Inform parent component
    onElementChange(updatedElement);
  };

  // Render different editor based on element type
  const renderElementEditor = () => {
    switch (element.type) {
      case 'text':
        return (
          <div className="form-group">
            <label>Text Content (Markdown supported)</label>
            <RichTextEditor 
              value={element.content || ''} 
              onChange={(value) => handleFieldChange('content', value)}
              minHeight={200}
              placeholder="## Markdown Heading\n\nAdd your content here. You can use [[ref|term name|term-id]] syntax to link to glossary terms."
            />
          </div>
        );
        
      case 'explanation':
        return (
          <div className="form-group">
            <label>Explanation Content (Markdown supported)</label>
            <RichTextEditor 
              value={element.content || ''} 
              onChange={(value) => handleFieldChange('content', value)}
              minHeight={150}
              placeholder="Add detailed explanation with markdown support."
            />
          </div>
        );
        
      case 'note':
        return (
          <div className="form-group">
            <label>Note Content (Markdown supported)</label>
            <RichTextEditor 
              value={element.content || ''} 
              onChange={(value) => handleFieldChange('content', value)}
              minHeight={100}
              placeholder="Add a note with markdown support."
            />
          </div>
        );
        
      case 'example':
        return (
          <ExampleEditor 
            example={element} 
            onExampleChange={onElementChange}
          />
        );

      case 'exercise-ref':
        return (
          <div className="exercise-ref-editor">
            <div className="form-group">
              <label>Exercise ID</label>
              <input 
                type="text" 
                value={element.exerciseId || ''} 
                onChange={(e) => handleFieldChange('exerciseId', e.target.value)}
                placeholder="exercise-id"
              />
              <div className="field-help">
                ID of the exercise to embed in this slide
              </div>
            </div>

            <div className="form-group">
              <label>Title</label>
              <input 
                type="text" 
                value={element.title || ''} 
                onChange={(e) => handleFieldChange('title', e.target.value)}
                placeholder="Practice Exercise"
              />
              <div className="field-help">
                Title shown above the exercise
              </div>
            </div>

            <div className="form-group">
              <label>Instruction</label>
              <textarea
                value={element.instruction || ''}
                onChange={(e) => handleFieldChange('instruction', e.target.value)}
                rows={3}
                placeholder="Instructions for this practice exercise"
              />
              <div className="field-help">
                Instructions shown before the exercise
              </div>
            </div>
          </div>
        );

      case 'interactive-sentence':
        return (
          <InteractiveSentenceEditor
            element={element}
            onChange={onElementChange}
          />
        );
      
      default:
        return (
          <div className="error-message">
            Unknown element type: {element.type}
          </div>
        );
    }
  };

  return (
    <div className="element-editor">
      <div className="element-header">
        <div className="element-type">
          <label>Element Type:</label>
          <select 
            value={element.type} 
            onChange={(e) => handleFieldChange('type', e.target.value)}
          >
            <option value="text">Text</option>
            <option value="explanation">Explanation</option>
            <option value="example">Example</option>
            <option value="note">Note</option>
            <option value="interactive-sentence">Interactive Sentence</option>
            <option value="exercise-ref">Exercise Reference</option>
          </select>
        </div>
        
        <div className="element-actions">
          <button 
            onClick={onMoveUp} 
            disabled={!canMoveUp}
            className="move-btn"
          >
            ↑
          </button>
          <button 
            onClick={onMoveDown} 
            disabled={!canMoveDown}
            className="move-btn"
          >
            ↓
          </button>
          <button 
            onClick={onDelete} 
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      </div>
      
      <div className="element-content">
        {renderElementEditor()}
      </div>
    </div>
  );
};

export default ElementEditor;