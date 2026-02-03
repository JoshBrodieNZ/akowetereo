import React, { useState, useEffect } from 'react';
import SlideEditor from './SlideEditor';
import TagsEditor from './TagsEditor';
import RichTextEditor from '../../common/RichTextEditor/RichTextEditor';
import { useStreams } from '../../../contexts/StreamContext';
import './LessonEditor.css';

const LessonEditor = ({ lesson, onLessonChange }) => {
  const [expandedSlides, setExpandedSlides] = useState({});
  const [streamInfo, setStreamInfo] = useState(null);
  const { findStreamByLessonId } = useStreams();
  
  // Find which stream this lesson belongs to
  useEffect(() => {
    if (lesson && lesson.id) {
      const stream = findStreamByLessonId(lesson.id);
      setStreamInfo(stream);
    } else {
      setStreamInfo(null);
    }
  }, [lesson.id, findStreamByLessonId]);

  // Reset expanded slides ONLY when lesson ID changes (distinct from initial load)
  // We use a ref to track the previous ID
  const prevLessonIdRef = React.useRef(lesson?.id);
  useEffect(() => {
    if (prevLessonIdRef.current !== lesson?.id) {
       setExpandedSlides({});
       prevLessonIdRef.current = lesson?.id;
    }
  }, [lesson?.id]);
  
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
      elements: [
        {
          type: 'text',
          content: '## New Slide Content\n\nAdd your content here.'
        }
      ]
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
  
  // Store slide expanded states in ref to preserve during re-renders
  const expandedSlidesRef = React.useRef(expandedSlides);
  
  // Update ref when state changes
  useEffect(() => {
    expandedSlidesRef.current = expandedSlides;
  }, [expandedSlides]);
  
  // Handle changes to a specific slide
  const handleSlideChange = (index, updatedSlide) => {
    const updatedContent = [...lesson.content];
    updatedContent[index] = updatedSlide;
    
    // Create updated lesson object
    const updatedLesson = {
      ...lesson,
      content: updatedContent
    };
    
    // Save current expanded state before update
    const currentExpandedState = {...expandedSlidesRef.current};
    
    // Call the parent handler with the updated lesson
    onLessonChange(updatedLesson);
    
    // Restore expanded state after next render
    setTimeout(() => {
      setExpandedSlides(currentExpandedState);
    }, 0);
  };
  
  return (
    <div className="lesson-editor">
      <div className="lesson-properties">
        <h3>Lesson Properties</h3>
        
        {streamInfo && (
          <div className="stream-info-box">
            <p>This lesson is part of stream: <strong>{streamInfo.title}</strong> ({streamInfo.id})</p>
            <p>Stream level: {streamInfo.level}</p>
            <p>Position: {streamInfo.lessons.indexOf(lesson.id) + 1} of {streamInfo.lessons.length}</p>
            <div className="info-note">
              To change stream membership, use the Stream Editor tool from the debug dashboard.
            </div>
          </div>
        )}
        
        {!streamInfo && (
          <div className="stream-info-box no-stream">
            <p>This lesson is not currently part of any stream.</p>
            <div className="info-note">
              Use the Stream Editor tool from the debug dashboard to add this lesson to a stream.
            </div>
          </div>
        )}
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
          <RichTextEditor 
            key={`description-${lesson.id}`} // Add key to force re-render when lesson changes
            value={lesson.description} 
            onChange={(value) => handleLessonChange('description', value)}
            minHeight={120}
            placeholder="Brief description of what this lesson covers"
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
        
        <div className="form-group">
          <label>Level</label>
          <input 
            type="number" 
            value={lesson.level || ''} 
            onChange={(e) => handleLessonChange('level', e.target.value ? parseInt(e.target.value, 10) : null)}
            placeholder="1-10"
            min="1"
            max="10"
          />
          <div className="field-help">
            Difficulty level of the lesson (1=beginner, 2=intermediate, etc.)
          </div>
        </div>
        
        <div className="form-group">
          <label>Tags</label>
          <TagsEditor 
            tags={lesson.tags || []} 
            onTagsChange={(tags) => handleLessonChange('tags', tags)} 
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
                  title="Delete Slide"
                  className="delete-btn"
                >
                  ✕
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