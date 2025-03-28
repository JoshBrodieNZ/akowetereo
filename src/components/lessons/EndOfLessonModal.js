import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  findNextLesson, 
  findRelatedLessons, 
  findNextLessonInStream, 
  isLastLessonInStream, 
  findStreamByLessonId 
} from '../../data/lessons';
import './EndOfLessonModal.css';

const EndOfLessonModal = ({ 
  lesson, 
  onClose,
  exerciseScore = null,
  exerciseTotal = null
}) => {
  const navigate = useNavigate();
  
  // Stream-aware navigation - find next lesson in the same stream
  const nextLessonInStream = findNextLessonInStream(lesson.id);
  
  // Check if this is the last lesson in its stream
  const isLastInStream = isLastLessonInStream(lesson.id);
  
  // Get the current stream (for wrap-up navigation)
  const currentStream = findStreamByLessonId(lesson.id);
  
  // For backward compatibility
  const nextLesson = nextLessonInStream || findNextLesson(lesson.id);
  
  const relatedLessons = findRelatedLessons(lesson.id, 3);
  
  // Note: We no longer need handleContinueToExercise as the modal 
  // is only shown when the exercise is already completed
  
  // Handle continue to next lesson within the stream
  const handleContinueToNextLesson = () => {
    onClose();
    navigate(`/lessons/${nextLesson.id}`);
  };
  
  // Handle continue to stream wrap-up (for last lesson in a stream)
  const handleContinueToStreamWrapUp = () => {
    onClose();
    navigate(`/streams/${currentStream.id}/wrap-up`);
  };
  
  // Handle related lesson selection
  const handleRelatedLesson = (lessonId) => {
    onClose();
    navigate(`/lessons/${lessonId}`);
  };
  
  // Handle return to index
  const handleReturnToIndex = () => {
    onClose();
    navigate('/lessons');
  };
  
  return (
    <div className="end-lesson-modal-overlay">
      <div className="end-lesson-modal">
        <div className="modal-header">
          <h2>Lesson Complete!</h2>
          <button className="close-modal-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          <p className="completion-message">
            You've completed <strong>{lesson.title}</strong>!
          </p>
          
          {/* Show exercise score if available and valid */}
          {exerciseScore !== null && exerciseTotal !== null && exerciseTotal > 0 && (
            <div className="exercise-score-summary">
              <div className="score-display">
                <div className="score-circle">
                  <span className="score-number">{exerciseScore || 0}</span>
                  <span className="score-total">/{exerciseTotal}</span>
                </div>
              </div>
              
              <p className="score-message">
                {(exerciseScore || 0) === exerciseTotal 
                  ? 'Perfect score! Ka pai! (Well done!)' 
                  : `Good effort! You scored ${exerciseScore || 0} out of ${exerciseTotal}.`}
              </p>
            </div>
          )}
          
          <div className="navigation-options">
            {isLastInStream && currentStream ? (
              <button 
                className="continue-option primary-btn" 
                onClick={handleContinueToStreamWrapUp}
              >
                Continue to Stream Wrap-Up
              </button>
            ) : nextLesson && (
              <button 
                className="continue-option primary-btn" 
                onClick={handleContinueToNextLesson}
              >
                Continue to Next Lesson: {nextLesson.title}
              </button>
            )}
            
            <button 
              className="index-option secondary-btn"
              onClick={handleReturnToIndex}
            >
              Return to Lesson Index
            </button>
          </div>
          
          {relatedLessons.length > 0 && (
            <div className="related-lessons">
              <h3>Related Lessons</h3>
              <div className="related-lessons-list">
                {relatedLessons.map(relatedLesson => (
                  <div 
                    key={relatedLesson.id} 
                    className="related-lesson-card"
                    onClick={() => handleRelatedLesson(relatedLesson.id)}
                  >
                    <h4>{relatedLesson.title}</h4>
                    <p>{relatedLesson.description}</p>
                    
                    <div className="related-lesson-tags">
                      {relatedLesson.tags && relatedLesson.tags.map(tag => (
                        <span key={tag} className="related-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EndOfLessonModal;