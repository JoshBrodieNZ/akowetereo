import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import { exercisesData } from '../../data/exercises/exercisesData';
import { useLessons } from '../../contexts/LessonContext';
import MultipleChoiceExercise from './MultipleChoiceExercise';
import DragDropMatchingExercise from './DragDropMatchingExercise';
import WordArrangementExercise from './WordArrangementExercise';
import SectionSelectionExercise from './SectionSelectionExercise';
import TrueFalseExercise from './TrueFalseExercise';
import EndOfLessonModal from '../lessons/EndOfLessonModal';
import './ExerciseView.css';

/**
 * Exercise view component for displaying and interacting with exercises
 * Can be used standalone via router or embedded within lessons
 * 
 * @param {Object} props
 * @param {Object} props.exercise - The exercise object (when used in embedded mode)
 * @param {string} props.customInstructions - Custom instructions to override the default
 * @param {Function} props.onComplete - Callback when the exercise is completed
 * @param {boolean} props.embedMode - Whether this is embedded in a lesson
 * @param {boolean} props.hideTitle - Whether to hide the exercise title (useful when embedded)
 */
const ExerciseView = ({ 
  exercise: embeddedExercise, 
  customInstructions, 
  onComplete, 
  onSkip, /** New prop for skip functionality */
  embedMode = false,
  hideTitle = false
}) => {
  const { exerciseId } = useParams();
  const navigate = useNavigate();
  const { completeExercise } = useProgress();
  const { lessons } = useLessons();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0); // Track numeric score
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [exerciseCompleted, setExerciseCompleted] = useState(false);
  const [showLessonCompleteModal, setShowLessonCompleteModal] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState([]);
  const [retryCount, setRetryCount] = useState(0); /** Track retries to reset child components */
  
  // Use embedded exercise if provided, otherwise find by ID from params
  const exercise = embeddedExercise || exercisesData.find(ex => ex.id === exerciseId);
  
  // Find the lesson associated with this exercise (only for standalone mode)
  const associatedLesson = !embedMode && lessons ? lessons.find(l => l.exercise === exerciseId) : null;
  
  useEffect(() => {
    // Reset states when exercise changes
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowFeedback(false);
    setIsCorrect(false);
    setExerciseCompleted(false);
    setShowLessonCompleteModal(false);
    setAnsweredCorrectly([]);
    
    // Only scroll to top on initial exercise load
    if (!embedMode) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [exerciseId, embeddedExercise, embedMode]);
  
  if (!exercise) {
    // Only show not found message in standalone mode
    if (embedMode) {
      return <div className="error-message">Exercise not found</div>;
    }
    
    return (
      <div className="exercise-not-found">
        <h2>Exercise Not Found</h2>
        <p>The exercise you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/lessons')} className="primary-btn">
          Back to Lessons
        </button>
      </div>
    );
  }
  
  const handleAnswer = (isAnswerCorrect) => {
    setIsCorrect(isAnswerCorrect);
    setShowFeedback(true);
    
    console.log(`Answer for question ${currentQuestionIndex + 1}/${exercise.questions.length} is:`, isAnswerCorrect ? 'CORRECT' : 'INCORRECT');
    
    // Check the question type
    const questionType = exercise.questions[currentQuestionIndex].type;
    console.log(`Question type: ${questionType}`);
    
    if (isAnswerCorrect) {
      // Only increment score if this question hasn't been answered correctly before
      if (!answeredCorrectly.includes(currentQuestionIndex)) {
        // Add this question to the list of correctly answered questions
        setAnsweredCorrectly(prev => [...prev, currentQuestionIndex]);
        
        // Ensure score is always a number
        setScore(prevScore => {
          const newScore = prevScore + 1;
          console.log(`Score updated from ${prevScore} to ${newScore}`);
          return newScore;
        });
      } else {
        console.log(`Question ${currentQuestionIndex + 1} already answered correctly, not incrementing score`);
      }
    }
    
    // No special handling needed - all exercise types use the same pattern now
    console.log(`Question ${currentQuestionIndex + 1} feedback will be shown in the ${questionType} component`);
  };
  
  const handleNext = () => {
    // If the exercise is already completed, don't do anything
    if (exerciseCompleted) {
      console.log('Exercise already completed, ignoring next button');
      return;
    }
    
    setShowFeedback(false);
    
    if (currentQuestionIndex < exercise.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      // Smooth scroll to top of the question container
      if (!embedMode) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      // This is the last question, and the user has seen the feedback
      // Mark the exercise as completed to prevent re-rendering
      setExerciseCompleted(true);
      
      // Calculate final score - ensure it's a number
      // The last question's score needs to be added if it was correct
      const finalScore = isCorrect ? score + 1 : score;
      console.log('Final exercise score (numeric):', finalScore, 'from', exercise.questions.length, 'questions');
      console.log('Exercise completed, notifying parent');
      
      // Handle embedded exercises
      if (embedMode) {
        
        // In embedded mode, notify the parent component immediately
        if (onComplete) {
          // Make absolutely sure we're passing a valid number
          const numericScore = isNaN(Number(finalScore)) ? 0 : Number(finalScore);
          console.log('ExerciseView: Passing score to parent:', numericScore, '(type:', typeof numericScore, ')');
            
          // Pass ONLY the numeric score to the parent component
          onComplete(numericScore);
        }
      } else {
        // In standalone mode, record completion and show modal
        completeExercise(exercise.id, finalScore);
        
        // Check if we have a valid associated lesson before showing the modal
        if (associatedLesson) {
          // Show the lesson complete modal directly
          setShowLessonCompleteModal(true);
        } else {
          // Fallback if no associated lesson is found
          console.error('No associated lesson found for exercise:', exercise.id);
          navigate('/lessons');
        }
      }
    }
  };
  
  // Handle closing the lesson complete modal
  const handleCloseLessonCompleteModal = () => {
    setShowLessonCompleteModal(false);
    
    // Default navigation if modal is dismissed
    navigate('/lessons');
  };

  /**
   * Resets the current question's state for a retry 
   */
  const handleRetry = () => {
    setShowFeedback(false);
    setIsCorrect(false);
    // Increment retry trigger to notify child components to reset
    setRetryCount(prev => prev + 1);
  };
  
  const renderQuestion = () => {
    const question = exercise.questions[currentQuestionIndex];
    
    // Always render the appropriate question component
    let questionComponent;
    switch (question.type) {
      case 'multiple-choice':
        questionComponent = (
          <MultipleChoiceExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
        break;
      case 'matching':
        questionComponent = (
          <DragDropMatchingExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
        break;
      case 'word-arrangement':
        questionComponent = (
          <WordArrangementExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
        break;
      case 'section-selection':
        questionComponent = (
          <SectionSelectionExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
        break;
      case 'true-false':
        questionComponent = (
          <TrueFalseExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
        break;
      default:
        questionComponent = <p>Unsupported question type: {question.type}</p>;
    }
    
    // All exercise types now support the same button pattern
    // Modify the component to handle feedback and next button consistently
    return React.cloneElement(questionComponent, {
      // Pass additional props to modify the component's behavior
      showFeedback: showFeedback,
      isCorrect: isCorrect,
      feedback: showFeedback ? (
        isCorrect ? question.correctFeedback || 'Correct!' : question.incorrectFeedback || 'Try again!'
      ) : null,
      explanation: !isCorrect && question.explanation ? question.explanation : null,
      onNextClick: handleNext,
      isLastQuestion: currentQuestionIndex >= exercise.questions.length - 1,
      // New props for retry functionality
      onRetry: handleRetry,
      retryTrigger: retryCount
    });
  };
  
  // Apply different styling for embedded exercises
  const viewClassName = embedMode ? "exercise-view embedded" : "exercise-view";
  
  // For embedded exercises that are completed, show nothing
  // This allows the parent ExerciseInLesson to take over and show completion
  if (embedMode && exerciseCompleted) {
    console.log('Exercise completed in embedded mode, rendering nothing');
    return null;
  }
  
  return (
    <div className={viewClassName}>
      {/* Show the lesson complete modal when exercise is finished */}
      {showLessonCompleteModal && associatedLesson && exercise && (
        <EndOfLessonModal 
          lesson={associatedLesson} 
          onClose={handleCloseLessonCompleteModal}
          exerciseScore={score}
          exerciseTotal={exercise.questions ? exercise.questions.length : 0}
        />
      )}
      
      {!hideTitle && (
        <div className="exercise-header">
          <h2>{exercise.title}</h2>
        </div>
      )}

      {/* Skip Button for embedded exercises */}
      {embedMode && onSkip && (
        <div className="exercise-actions-top">
           <button 
             className="skip-btn secondary-btn" 
             onClick={() => {
               // Skip just calls onSkip - completing the exercise without score
               // and continuing the lesson flow
               onSkip();
             }}
           >
             Skip Exercise
           </button>
        </div>
      )}

      
      <div className="exercise-content card">
        {/* Show custom instructions if provided */}
        {customInstructions && (
          <div className="custom-instructions">
            <p>{customInstructions}</p>
          </div>
        )}
        
        {/* Show the default instructions if no custom ones */}
        {!customInstructions && exercise.instructions && (
          <div className="instructions">
            <p>{exercise.instructions}</p>
          </div>
        )}
        
        {renderQuestion()}
        
        {/* No need for special handling anymore - all components handle their own buttons */}
      </div>
      
      {/* Progress indicator moved to bottom */}
      <div className="exercise-progress-bottom">
        <div className="progress-text">
          Question {currentQuestionIndex + 1} of {exercise.questions.length}
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${((currentQuestionIndex + 1) / exercise.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseView;