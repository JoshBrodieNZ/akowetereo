import React, { useState } from 'react';
import './StreamEditor.css';

const StreamEditor = ({ stream, allLessons, onStreamChange }) => {
  const [expandedSection, setExpandedSection] = useState('lessons'); // Default to lessons expanded
  
  // Handle changes to stream properties
  const handleStreamChange = (field, value) => {
    onStreamChange({
      ...stream,
      [field]: value
    });
  };
  
  // Handle changes to wrap-up content properties
  const handleWrapUpChange = (field, value) => {
    onStreamChange({
      ...stream,
      wrapUpContent: {
        ...stream.wrapUpContent,
        [field]: value
      }
    });
  };
  
  // Handle adding/removing key points
  const handleKeyPointChange = (index, value) => {
    const updatedKeyPoints = [...stream.wrapUpContent.keyPoints];
    updatedKeyPoints[index] = value;
    
    onStreamChange({
      ...stream,
      wrapUpContent: {
        ...stream.wrapUpContent,
        keyPoints: updatedKeyPoints
      }
    });
  };
  
  const handleAddKeyPoint = () => {
    const updatedKeyPoints = [...stream.wrapUpContent.keyPoints, 'New key point'];
    
    onStreamChange({
      ...stream,
      wrapUpContent: {
        ...stream.wrapUpContent,
        keyPoints: updatedKeyPoints
      }
    });
  };
  
  const handleRemoveKeyPoint = (index) => {
    const updatedKeyPoints = [...stream.wrapUpContent.keyPoints];
    updatedKeyPoints.splice(index, 1);
    
    onStreamChange({
      ...stream,
      wrapUpContent: {
        ...stream.wrapUpContent,
        keyPoints: updatedKeyPoints
      }
    });
  };
  
  // Handle adding/removing lessons
  const handleAddLesson = (lessonId) => {
    // Don't add if already in the stream
    if (stream.lessons.includes(lessonId)) return;
    
    const updatedLessons = [...stream.lessons, lessonId];
    onStreamChange({
      ...stream,
      lessons: updatedLessons
    });
  };
  
  const handleRemoveLesson = (lessonId) => {
    const updatedLessons = stream.lessons.filter(id => id !== lessonId);
    onStreamChange({
      ...stream,
      lessons: updatedLessons
    });
  };
  
  const handleMoveLessonUp = (index) => {
    if (index === 0) return; // Already at the top
    
    const updatedLessons = [...stream.lessons];
    const lessonId = updatedLessons[index];
    updatedLessons.splice(index, 1); // Remove from current position
    updatedLessons.splice(index - 1, 0, lessonId); // Insert at new position
    
    onStreamChange({
      ...stream,
      lessons: updatedLessons
    });
  };
  
  const handleMoveLessonDown = (index) => {
    if (index === stream.lessons.length - 1) return; // Already at the bottom
    
    const updatedLessons = [...stream.lessons];
    const lessonId = updatedLessons[index];
    updatedLessons.splice(index, 1); // Remove from current position
    updatedLessons.splice(index + 1, 0, lessonId); // Insert at new position
    
    onStreamChange({
      ...stream,
      lessons: updatedLessons
    });
  };
  
  // Get lessons not in the current stream
  const getAvailableLessons = () => {
    return allLessons.filter(lesson => !stream.lessons.includes(lesson.id));
  };
  
  // Get lessons in the current stream
  const getStreamLessons = () => {
    return stream.lessons.map(lessonId => {
      const lesson = allLessons.find(l => l.id === lessonId);
      return lesson || { id: lessonId, title: `Unknown Lesson (${lessonId})`, description: 'Lesson not found' };
    });
  };
  
  // Toggle expanded section
  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };
  
  return (
    <div className="stream-editor">
      <div className="stream-properties">
        <h3>Stream Properties</h3>
        <div className="form-group">
          <label>Stream ID</label>
          <input 
            type="text" 
            value={stream.id} 
            onChange={(e) => handleStreamChange('id', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Title</label>
          <input 
            type="text" 
            value={stream.title} 
            onChange={(e) => handleStreamChange('title', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea 
            value={stream.description} 
            onChange={(e) => handleStreamChange('description', e.target.value)}
            rows={3}
          />
        </div>
        <div className="form-group">
          <label>Level</label>
          <input 
            type="number" 
            value={stream.level} 
            onChange={(e) => handleStreamChange('level', parseInt(e.target.value, 10) || 1)}
            min="1"
            max="10"
          />
          <div className="field-help">
            Level indicator (1=beginner, 2=intermediate, etc.)
          </div>
        </div>
      </div>
      
      <div className="stream-content-sections">
        {/* Lessons Section */}
        <div className="section-card">
          <div 
            className={`section-header ${expandedSection === 'lessons' ? 'expanded' : ''}`} 
            onClick={() => toggleSection('lessons')}
          >
            <h3>Lessons ({stream.lessons.length})</h3>
            <span className="expand-icon">{expandedSection === 'lessons' ? '−' : '+'}</span>
          </div>
          
          {expandedSection === 'lessons' && (
            <div className="section-content">
              <div className="stream-lessons">
                <h4>Lessons in Stream</h4>
                {getStreamLessons().length > 0 ? (
                  <div className="lessons-list">
                    {getStreamLessons().map((lesson, index) => (
                      <div key={lesson.id} className="stream-lesson-item">
                        <div className="lesson-info">
                          <div className="lesson-order">{index + 1}</div>
                          <div className="lesson-details">
                            <h5>{lesson.title}</h5>
                            <div className="lesson-id">{lesson.id}</div>
                          </div>
                        </div>
                        <div className="lesson-actions">
                          <button 
                            onClick={() => handleMoveLessonUp(index)} 
                            disabled={index === 0}
                            className="move-btn"
                          >
                            ↑
                          </button>
                          <button 
                            onClick={() => handleMoveLessonDown(index)} 
                            disabled={index === stream.lessons.length - 1}
                            className="move-btn"
                          >
                            ↓
                          </button>
                          <button 
                            onClick={() => handleRemoveLesson(lesson.id)} 
                            className="remove-btn"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-list">
                    <p>No lessons in this stream yet. Add lessons from the list below.</p>
                  </div>
                )}
                
                <h4>Available Lessons</h4>
                {getAvailableLessons().length > 0 ? (
                  <div className="available-lessons">
                    {getAvailableLessons().map(lesson => (
                      <div key={lesson.id} className="available-lesson-item">
                        <div className="lesson-info">
                          <h5>{lesson.title}</h5>
                          <div className="lesson-id">{lesson.id}</div>
                          <p className="lesson-description">{lesson.description}</p>
                        </div>
                        <button 
                          onClick={() => handleAddLesson(lesson.id)} 
                          className="add-btn"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-list">
                    <p>All available lessons have been added to this stream.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Wrap-Up Content Section */}
        <div className="section-card">
          <div 
            className={`section-header ${expandedSection === 'wrapup' ? 'expanded' : ''}`} 
            onClick={() => toggleSection('wrapup')}
          >
            <h3>Wrap-Up Content</h3>
            <span className="expand-icon">{expandedSection === 'wrapup' ? '−' : '+'}</span>
          </div>
          
          {expandedSection === 'wrapup' && (
            <div className="section-content">
              <div className="wrap-up-content">
                <div className="form-group">
                  <label>Title</label>
                  <input 
                    type="text" 
                    value={stream.wrapUpContent.title} 
                    onChange={(e) => handleWrapUpChange('title', e.target.value)}
                  />
                </div>
                
                <div className="form-group">
                  <label>Summary</label>
                  <textarea 
                    value={stream.wrapUpContent.summary} 
                    onChange={(e) => handleWrapUpChange('summary', e.target.value)}
                    rows={4}
                  />
                </div>
                
                <div className="form-group">
                  <label>Key Points</label>
                  <div className="key-points-list">
                    {stream.wrapUpContent.keyPoints.map((point, index) => (
                      <div key={index} className="key-point-item">
                        <input 
                          type="text" 
                          value={point} 
                          onChange={(e) => handleKeyPointChange(index, e.target.value)}
                        />
                        <button 
                          onClick={() => handleRemoveKeyPoint(index)} 
                          className="remove-btn"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={handleAddKeyPoint} 
                      className="add-key-point-btn"
                    >
                      + Add Key Point
                    </button>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Next Steps</label>
                  <textarea 
                    value={stream.wrapUpContent.nextSteps} 
                    onChange={(e) => handleWrapUpChange('nextSteps', e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StreamEditor;