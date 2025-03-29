import React, { useState } from 'react';

/**
 * AddElementButton - Component for adding new elements to the grammar term
 * 
 * @param {Object} props
 * @param {Function} props.onAddElement - Callback for when a new element should be added
 * @returns {JSX.Element} - Rendered add element button with modal
 */
const AddElementButton = ({ onAddElement }) => {
  const [showModal, setShowModal] = useState(false);
  
  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);
  
  const handleAddElement = (type) => {
    // Create and add a new element based on the selected type
    let newElement = { type };
    
    // Initialize element based on type
    switch (type) {
      case 'text':
        newElement.content = '';
        break;
      case 'explanation':
        newElement.content = '';
        newElement.title = '';
        break;
      case 'note':
        newElement.content = '';
        break;
      case 'example':
        newElement = {
          ...newElement,
          maori: '',
          english: '',
          explanation: ''
        };
        break;
      default:
        break;
    }
    
    // Call the callback to add the element
    onAddElement(newElement);
    
    // Close the modal
    closeModal();
  };
  
  return (
    <>
      <button className="add-element-btn" onClick={openModal}>
        <span className="icon">+</span> Add Content Element
      </button>
      
      {showModal && (
        <div className="add-element-modal">
          <div className="add-element-modal-content">
            <div className="modal-header">
              <h3>Add Content Element</h3>
              <button className="close-modal-btn" onClick={closeModal}>×</button>
            </div>
            
            <div className="element-type-buttons">
              <button 
                className="type-text"
                onClick={() => handleAddElement('text')}
              >
                <div className="element-icon">T</div>
                <div className="element-label">Text</div>
                <div className="element-description">Main text content with Markdown support</div>
              </button>
              
              <button 
                className="type-example"
                onClick={() => handleAddElement('example')}
              >
                <div className="element-icon">Ex</div>
                <div className="element-label">Example</div>
                <div className="element-description">Example with Māori and English translations</div>
              </button>
              
              <button 
                className="type-explanation"
                onClick={() => handleAddElement('explanation')}
              >
                <div className="element-icon">!</div>
                <div className="element-label">Explanation</div>
                <div className="element-description">Detailed explanation with optional title</div>
              </button>
              
              <button 
                className="type-note"
                onClick={() => handleAddElement('note')}
              >
                <div className="element-icon">*</div>
                <div className="element-label">Note</div>
                <div className="element-description">Important note displayed in a highlighted box</div>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddElementButton;