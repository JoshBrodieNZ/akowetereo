import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  findNextLesson, 
  findRelatedLessons, 
  findNextLessonInStream, 
  isLastLessonInStream, 
  findStreamByLessonId,
  isStreamCompleted
} from '../../data/lessons';
import { ProgressContext } from '../../contexts/ProgressContext';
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
  
  // Stream-aware navigation - find next lesson in the same stream
  const nextLessonInStream = findNextLessonInStream(lesson.id);
  
  // Get the current stream (for wrap-up navigation)
  const currentStream = findStreamByLessonId(lesson.id);
  
  // Check if this is the last lesson in its stream - only valid if it's in a stream
  const isLastInStream = currentStream ? isLastLessonInStream(lesson.id) : false;
  
  // Check if all lessons in the stream are completed after this lesson
  const isStreamNowCompleted = currentStream ? 
    isStreamCompleted(currentStream.id, [...progress.completedLessons, lesson.id]) : 
    false;
  
  console.log('Lesson:', lesson.id, 'Stream:', currentStream?.id, 'IsLastInStream:', isLastInStream, 'IsStreamNowCompleted:', isStreamNowCompleted);
  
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
          
          {/* Show exercise scores summary */}
          {(exerciseScores && exerciseScores.length > 0) ? (
            <div className="exercise-score-summary">
              <h3>Practice Summary</h3>
              <div className="exercises-completed">
                <p>You completed {exerciseScores.length} practice exercises in this lesson.</p>
                
                {/* Calculate total score */}
                {(() => {
                  // Extract numeric scores and ensure they are numbers
                  // Using Number constructor for more reliable conversion
                  const scores = exerciseScores.map(ex => {
                    // Force conversion to number using Number constructor
                    let numScore = 0;
                    try {
                      numScore = Number(ex.score) || 0;
                      // If NaN, use 0
                      if (isNaN(numScore)) numScore = 0;
                    } catch (e) {
                      console.error('Error converting score to number:', ex.score, e);
                      numScore = 0;
                    }
                    
                    console.log('Exercise:', ex.exerciseId, 'Original Score:', ex.score, 'Numeric Score:', numScore);
                    return numScore;
                  });
                  
                  // Sum the numeric scores with protection against NaN
                  let totalScore = 0;
                  try {
                    totalScore = scores.reduce((sum, score) => {
                      const validScore = isNaN(score) ? 0 : score;
                      return sum + validScore;
                    }, 0);
                  } catch (e) {
                    console.error('Error calculating total score:', e);
                  }
                  
                  // Ensure totalScore is a valid number
                  totalScore = isNaN(totalScore) ? 0 : totalScore;
                  
                  // Don't assume 5 points per exercise - use the actual scores
                  // Estimate total possible based on number of exercises
                  const totalPossible = exerciseScores.length * 3;
                  
                  console.log('Exercise scores (validated):', scores);
                  console.log('Total score (numeric, validated):', totalScore, 'type:', typeof totalScore);
                  
                  return (
                    <div className="total-score">
                      <div className="score-circle">
                        <span className="score-number">{isNaN(totalScore) ? 0 : totalScore}</span>
                        <span className="score-total">/{totalPossible}</span>
                      </div>
                      
                      <p className="score-message">
                        {totalScore === totalPossible
                          ? 'Perfect score! Ka pai! (Well done!)'
                          : `Good effort! You scored ${isNaN(totalScore) ? 0 : totalScore} out of ${totalPossible} points.`}
                      </p>
                    </div>
                  );
                })()}
              </div>
            </div>
          ) : (
            /* Show individual exercise score if available (for backward compatibility) */
            exerciseScore !== null && exerciseTotal !== null && exerciseTotal > 0 && (
              <div className="exercise-score-summary">
                <div className="score-display">
                  <div className="score-circle">
                    <span className="score-number">{isNaN(exerciseScore) ? 0 : Number(exerciseScore) || 0}</span>
                    <span className="score-total">/{exerciseTotal}</span>
                  </div>
                </div>
                
                <p className="score-message">
                  {(Number(exerciseScore) || 0) === exerciseTotal 
                    ? 'Perfect score! Ka pai! (Well done!)' 
                    : `Good effort! You scored ${isNaN(exerciseScore) ? 0 : Number(exerciseScore) || 0} out of ${exerciseTotal}.`}
                </p>
              </div>
            )
          )}
          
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