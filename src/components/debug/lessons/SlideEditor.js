import React, { useState, useEffect } from 'react';
import ElementEditor from './ElementEditor';
import './SlideEditor.css';

const SlideEditor = ({ slide, onSlideChange }) => {
  // Handle adding a new element
  const handleAddElement = (type) => {
    // Create a new element based on type
    let newElement;
    switch(type) {
      case 'text':
        newElement = {
          type: 'text',
          content: '## New Text Content\n\nAdd your content here.'
        };
        break;
      case 'explanation':
        newElement = {
          type: 'explanation',
          content: 'Add explanation content here.'
        };
        break;
      case 'note':
        newElement = {
          type: 'note',
          content: 'Add a note here.'
        };
        break;
      case 'example':
        newElement = {
          type: 'example',
          sentence: 'Enter an example sentence in te reo Māori.',
          translation: 'Enter the English translation.',
          breakdown: {
            sentence: [],
            clause: [],
            phrase: [],
            word: []
          }
        };
        break;
      case 'exercise-ref':
        newElement = {
          type: 'exercise-ref',
          exerciseId: 'exercise-id',
          title: 'Practice Question',
          instruction: 'Try this practice question to test your understanding.'
        };
        break;
      default:
        return;
    }
    
    // If this is the first element added, initialize the elements array
    const elements = slide.elements ? [...slide.elements] : [];
    
    // Update the slide
    const updatedSlide = {
      ...slide,
      elements: [...elements, newElement]
    };
    
    onSlideChange(updatedSlide);
  };
  
  // Handle element changes
  const handleElementChange = (index, updatedElement) => {
    if (!slide.elements) return;
    
    const elements = [...slide.elements];
    elements[index] = updatedElement;
    
    const updatedSlide = {
      ...slide,
      elements
    };
    
    onSlideChange(updatedSlide);
  };
  
  
  // Handle deleting an element
  const handleDeleteElement = (index) => {
    if (!slide.elements) return;
    
    const elements = [...slide.elements];
    elements.splice(index, 1);
    
    const updatedSlide = {
      ...slide,
      elements
    };
    
    onSlideChange(updatedSlide);
  };
  
  // Handle moving an element up or down
  const handleMoveElement = (index, direction) => {
    if (!slide.elements) return;
    if (direction !== 'up' && direction !== 'down') return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= slide.elements.length) return;
    
    const elements = [...slide.elements];
    const element = elements[index];
    
    // Remove the element and insert it at the new position
    elements.splice(index, 1);
    elements.splice(newIndex, 0, element);
    
    const updatedSlide = {
      ...slide,
      elements
    };
    
    onSlideChange(updatedSlide);
  };
  
  return (
    <div className="slide-edit-form">
      <div className="form-group">
        <label>Title</label>
        <input 
          type="text" 
          value={slide.title || ''} 
          onChange={(e) => {
            const updatedSlide = {
              ...slide,
              title: e.target.value
            };
            onSlideChange(updatedSlide);
          }}
          placeholder="Slide Title"
        />
      </div>
      
      <div className="elements-section">
        <div className="elements-header">
          <h4>Elements ({slide.elements?.length || 0})</h4>
          <div className="add-element-buttons">
            <button onClick={() => handleAddElement('text')} className="add-btn">Add Text</button>
            <button onClick={() => handleAddElement('explanation')} className="add-btn">Add Explanation</button>
            <button onClick={() => handleAddElement('example')} className="add-btn">Add Example</button>
            <button onClick={() => handleAddElement('note')} className="add-btn">Add Note</button>
            <button onClick={() => handleAddElement('exercise-ref')} className="add-btn">Add Exercise</button>
          </div>
        </div>
        
        {slide.elements && slide.elements.length > 0 ? (
          <div className="elements-list">
            {slide.elements.map((element, index) => (
              <ElementEditor 
                key={index}
                element={element}
                onElementChange={(updatedElement) => handleElementChange(index, updatedElement)}
                onDelete={() => handleDeleteElement(index)}
                onMoveUp={() => handleMoveElement(index, 'up')}
                onMoveDown={() => handleMoveElement(index, 'down')}
                canMoveUp={index > 0}
                canMoveDown={index < slide.elements.length - 1}
              />
            ))}
          </div>
        ) : (
          <div className="empty-elements">
            <p>No elements yet. Use the buttons above to add content elements.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlideEditor;