import React, { useState, useEffect } from 'react';
import ElementEditor from './ElementEditor';
import RichTextEditor from '../../common/RichTextEditor/RichTextEditor';
import './SlideEditor.css';

const SlideEditor = ({ slide, onSlideChange }) => {
  const [currentSlide, setCurrentSlide] = useState(slide);
  
  // Keep current slide state in sync with prop changes
  // but only when the slide reference changes
  useEffect(() => {
    setCurrentSlide(slide);
  }, [slide]);
  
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
    const elements = currentSlide.elements ? [...currentSlide.elements] : [];
    
    // Update the slide
    const updatedSlide = {
      ...currentSlide,
      elements: [...elements, newElement]
    };
    
    setCurrentSlide(updatedSlide);
    onSlideChange(updatedSlide);
  };
  
  // Handle element changes
  const handleElementChange = (index, updatedElement) => {
    if (!currentSlide.elements) return;
    
    const elements = [...currentSlide.elements];
    elements[index] = updatedElement;
    
    const updatedSlide = {
      ...currentSlide,
      elements
    };
    
    setCurrentSlide(updatedSlide);
    onSlideChange(updatedSlide);
  };
  
  
  // Handle deleting an element
  const handleDeleteElement = (index) => {
    if (!currentSlide.elements) return;
    
    const elements = [...currentSlide.elements];
    elements.splice(index, 1);
    
    const updatedSlide = {
      ...currentSlide,
      elements
    };
    
    setCurrentSlide(updatedSlide);
    onSlideChange(updatedSlide);
  };
  
  // Handle moving an element up or down
  const handleMoveElement = (index, direction) => {
    if (!currentSlide.elements) return;
    if (direction !== 'up' && direction !== 'down') return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= currentSlide.elements.length) return;
    
    const elements = [...currentSlide.elements];
    const element = elements[index];
    
    // Remove the element and insert it at the new position
    elements.splice(index, 1);
    elements.splice(newIndex, 0, element);
    
    const updatedSlide = {
      ...currentSlide,
      elements
    };
    
    setCurrentSlide(updatedSlide);
    onSlideChange(updatedSlide);
  };
  
  return (
    <div className="slide-edit-form">
      <div className="form-group">
        <label>Title</label>
        <input 
          type="text" 
          value={currentSlide.title || ''} 
          onChange={(e) => {
            const updatedSlide = {
              ...currentSlide,
              title: e.target.value
            };
            setCurrentSlide(updatedSlide);
            onSlideChange(updatedSlide);
          }}
          placeholder="Slide Title"
        />
      </div>
      
      <div className="elements-section">
        <div className="elements-header">
          <h4>Elements ({currentSlide.elements?.length || 0})</h4>
          <div className="add-element-buttons">
            <button onClick={() => handleAddElement('text')} className="add-btn">Add Text</button>
            <button onClick={() => handleAddElement('explanation')} className="add-btn">Add Explanation</button>
            <button onClick={() => handleAddElement('example')} className="add-btn">Add Example</button>
            <button onClick={() => handleAddElement('note')} className="add-btn">Add Note</button>
            <button onClick={() => handleAddElement('exercise-ref')} className="add-btn">Add Exercise</button>
          </div>
        </div>
        
        {currentSlide.elements && currentSlide.elements.length > 0 ? (
          <div className="elements-list">
            {currentSlide.elements.map((element, index) => (
              <ElementEditor 
                key={index}
                element={element}
                onElementChange={(updatedElement) => handleElementChange(index, updatedElement)}
                onDelete={() => handleDeleteElement(index)}
                onMoveUp={() => handleMoveElement(index, 'up')}
                onMoveDown={() => handleMoveElement(index, 'down')}
                canMoveUp={index > 0}
                canMoveDown={index < currentSlide.elements.length - 1}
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