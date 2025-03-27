import React, { useState } from 'react';
import SlideEditor from './SlideEditor';
import './LessonEditor.css';

const LessonEditor = ({ lesson, onLessonChange }) => {
  const [expandedSlides, setExpandedSlides] = useState({});
  
  // Handle changes to lesson properties
  const handleLessonChange = (field, value) => {
    onLessonChange({
      ...lesson,
      [field]: value
    });
  };
  
  // Add a new slide
  const handleAddSlide = () => {
    const newSlide = {
      title: 'New Slide',
      text: '## New Slide Content\n\nAdd your content here.'
    };
    
    const updatedLesson = {
      ...lesson,
      content: [...lesson.content, newSlide]
    };
    
    // Automatically expand the new slide
    setExpandedSlides({
      ...expandedSlides,
      [lesson.content.length]: true
    });
    
    onLessonChange(updatedLesson);
  };
  
  // Delete a slide
  const handleDeleteSlide = (index) => {
    if (window.confirm(`Are you sure you want to delete slide: "${lesson.content[index].title}"?`)) {
      const updatedContent = [...lesson.content];
      updatedContent.splice(index, 1);
      
      // Update expanded slides state to account for deleted slide
      const newExpandedSlides = {};
      Object.keys(expandedSlides).forEach(slideIndex => {
        const numIndex = parseInt(slideIndex, 10);
        if (numIndex < index) {
          newExpandedSlides[numIndex] = expandedSlides[numIndex];
        } else if (numIndex > index) {
          newExpandedSlides[numIndex - 1] = expandedSlides[numIndex];
        }
      });
      
      setExpandedSlides(newExpandedSlides);
      onLessonChange({
        ...lesson,
        content: updatedContent
      });
    }
  };
  
  // Move a slide up or down
  const handleMoveSlide = (index, direction) => {
    if (direction !== 'up' && direction !== 'down') return;
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === lesson.content.length - 1) return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    const updatedContent = [...lesson.content];
    const slide = updatedContent[index];
    
    // Remove the slide from its current position
    updatedContent.splice(index, 1);
    // Insert it at the new position
    updatedContent.splice(newIndex, 0, slide);
    
    // Update expanded slides state to account for moved slide
    const newExpandedSlides = {};
    Object.keys(expandedSlides).forEach(slideIndex => {
      const numIndex = parseInt(slideIndex, 10);
      if (numIndex === index) {
        newExpandedSlides[newIndex] = expandedSlides[numIndex];
      } else if (numIndex === newIndex) {
        newExpandedSlides[index] = expandedSlides[numIndex];
      } else {
        newExpandedSlides[numIndex] = expandedSlides[numIndex];
      }
    });
    
    setExpandedSlides(newExpandedSlides);
    onLessonChange({
      ...lesson,
      content: updatedContent
    });
  };
  
  // Toggle slide expansion
  const toggleSlide = (index) => {
    setExpandedSlides({
      ...expandedSlides,
      [index]: !expandedSlides[index]
    });
  };
  
  // Handle changes to a specific slide
  const handleSlideChange = (index, updatedSlide) => {
    const updatedContent = [...lesson.content];
    updatedContent[index] = updatedSlide;
    
    onLessonChange({
      ...lesson,
      content: updatedContent
    });
  };
  
  return (
    <div className="lesson-editor">
      <div className="lesson-properties">
        <h3>Lesson Properties</h3>
        <div className="form-group">
          <label>Lesson ID</label>
          <input 
            type="text" 
            value={lesson.id} 
            onChange={(e) => handleLessonChange('id', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Title</label>
          <input 
            type="text" 
            value={lesson.title} 
            onChange={(e) => handleLessonChange('title', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea 
            value={lesson.description} 
            onChange={(e) => handleLessonChange('description', e.target.value)}
            rows={3}
          />
        </div>
        <div className="form-group">
          <label>Exercise ID</label>
          <input 
            type="text" 
            value={lesson.exercise || ''} 
            onChange={(e) => handleLessonChange('exercise', e.target.value)}
            placeholder="exercise-id"
          />
        </div>
        
        <div className="form-group checkbox-group">
          <label>
            <input 
              type="checkbox" 
              checked={lesson.validated || false} 
              onChange={(e) => handleLessonChange('validated', e.target.checked)}
            />
            Validated Content
          </label>
          <div className="field-help">
            Check if this content is validated and ready for production use.
            Unvalidated content will be marked as placeholder in the application.
          </div>
        </div>
      </div>
      
      <div className="slides-editor">
        <div className="slides-header">
          <h3>Slides ({lesson.content.length})</h3>
          <button onClick={handleAddSlide} className="add-slide-btn">Add New Slide</button>
        </div>
        
        {lesson.content.map((slide, index) => (
          <div key={index} className="slide-item">
            <div className="slide-header" onClick={() => toggleSlide(index)}>
              <h4>{slide.title || `Slide ${index + 1}`}</h4>
              <div className="slide-actions">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMoveSlide(index, 'up');
                  }} 
                  disabled={index === 0}
                  className="move-btn"
                >
                  ↑
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMoveSlide(index, 'down');
                  }} 
                  disabled={index === lesson.content.length - 1}
                  className="move-btn"
                >
                  ↓
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteSlide(index);
                  }} 
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
            
            {expandedSlides[index] && (
              <SlideEditor 
                slide={slide}
                onSlideChange={(updatedSlide) => handleSlideChange(index, updatedSlide)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonEditor;