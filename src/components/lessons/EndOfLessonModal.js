import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useLessons } from '../../contexts/LessonContext';
import { useStreams } from '../../contexts/StreamContext';
import './EndOfLessonModal.css';

const EndOfLessonModal = ({ 
  lesson, 
  onClose,
  exerciseScore = null,
  exerciseTotal = null,
  exerciseScores = [] // Array of all exercises completed in this lesson
}) => {
  const navigate = useNavigate();
  const { progress } = useContext(ProgressContext);
  const { lessons, findNextLesson } = useLessons();
  const { findStreamByLessonId } = useStreams();
  
  // Get the current stream (for wrap-up navigation)
  const currentStream = findStreamByLessonId(lesson.id);
  
  // Stream-aware navigation - find next lesson in the same stream
  let nextLessonInStream = null;
  if (currentStream && currentStream.lessons) {
    const currentIndex = currentStream.lessons.indexOf(lesson.id);
    if (currentIndex !== -1 && currentIndex < currentStream.lessons.length - 1) {
      const nextId = currentStream.lessons[currentIndex + 1];
      nextLessonInStream = lessons.find(l => l.id === nextId);
    }
  }
  
  // Check if this is the last lesson in its stream - only valid if it's in a stream
  const isLastInStream = currentStream && currentStream.lessons
    ? currentStream.lessons[currentStream.lessons.length - 1] === lesson.id
    : false;
  
  // Check if all lessons in the stream are completed after this lesson
  const isStreamNowCompleted = currentStream && currentStream.lessons
    ? currentStream.lessons.every(id => 
        id === lesson.id || progress.completedLessons.includes(id)
      ) 
    : false;
  
  console.log('Lesson:', lesson.id, 'Stream:', currentStream?.id, 'IsLastInStream:', isLastInStream, 'IsStreamNowCompleted:', isStreamNowCompleted);
  
  // For backward compatibility
  const nextLesson = nextLessonInStream || findNextLesson(lesson.id);
  
  // Find related lessons logic
  const findRelated = (currentId, limit = 3) => {
    if (!lessons || !lessons.length) return [];
    
    // Find lessons that share tags with the current lesson
    const current = lessons.find(l => l.id === currentId);
    if (!current || !current.tags) return [];
    
    return lessons
      .filter(l => l.id !== currentId && l.tags && l.tags.some(t => current.tags.includes(t)))
      .map(l => ({
        ...l,
        matchScore: l.tags.filter(t => current.tags.includes(t)).length
      }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, limit);
  };
  
  const relatedLessons = findRelated(lesson.id, 3);
  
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
          <p className="completion-message" style={{ marginBottom: '10px' }}>
            You've completed <strong>{lesson.title}</strong>!
          </p>
          
          {/* Show exercise completion summary */}
          {(exerciseScores && exerciseScores.length > 0) ? (
            <div className="exercise-summary">
              <h3>Practice Summary</h3>
              <div className="exercises-completed">
                <p>You completed {exerciseScores.length} practice exercise{exerciseScores.length !== 1 ? 's' : ''} in this lesson.</p>
                <p className="completion-message">Great job practicing what you've learned!</p>
              </div>
            </div>
          ) : null}
          
          <div className="navigation-options">
            {/* Show stream wrap-up when all lessons in the stream are completed */}
            {currentStream && isStreamNowCompleted ? (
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