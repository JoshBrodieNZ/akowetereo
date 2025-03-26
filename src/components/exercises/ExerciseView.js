import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { exercisesData } from '../../data/exercises/exercisesData';
import { findLessonByExercise, findNextLesson } from '../../data/lessons';
import MultipleChoiceExercise from './MultipleChoiceExercise';
import DragDropMatchingExercise from './DragDropMatchingExercise';
import WordArrangementExercise from './WordArrangementExercise';
import SectionSelectionExercise from './SectionSelectionExercise';
import './ExerciseView.css';

const ExerciseView = () => {
  const { exerciseId } = useParams();
  const navigate = useNavigate();
  const { completeExercise } = useContext(ProgressContext);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  // Find the current exercise
  const exercise = exercisesData.find(ex => ex.id === exerciseId);
  
  useEffect(() => {
    // Reset states when exercise changes
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowFeedback(false);
    setIsCorrect(false);
    setCompleted(false);
    
    // Only scroll to top on initial exercise load
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [exerciseId]);
  
  if (!exercise) {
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
  
  const currentQuestion = exercise.questions[currentQuestionIndex];
  
  const handleAnswer = (isAnswerCorrect) => {
    setIsCorrect(isAnswerCorrect);
    setShowFeedback(true);
    
    if (isAnswerCorrect) {
      setScore(score + 1);
    }
  };
  
  const handleNext = () => {
    setShowFeedback(false);
    
    if (currentQuestionIndex < exercise.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      // Smooth scroll to top of the question container
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Exercise completed
      setCompleted(true);
      
      // Record completion in progress
      const finalScore = isCorrect ? score + 1 : score;
      completeExercise(exerciseId, finalScore);
    }
  };
  
  const handleFinish = () => {
    // Find the current lesson that this exercise belongs to
    const currentLesson = findLessonByExercise(exerciseId);
    console.log('Current lesson associated with exercise:', currentLesson);
    
    if (currentLesson) {
      // Find the next lesson in sequence
      const nextLesson = findNextLesson(currentLesson.id);
      console.log('Next lesson in sequence:', nextLesson);
      
      if (nextLesson) {
        // If there is a next lesson, navigate to it
        console.log('Navigating to next lesson after exercise:', nextLesson.id);
        navigate(`/lessons/${nextLesson.id}`);
        return;
      } else {
        console.log('No next lesson found for', currentLesson.id);
      }
    } else {
      console.log('Could not find lesson associated with exercise:', exerciseId);
    }
    
    // If no next lesson or can't determine the lesson path, go back to lessons list
    console.log('Falling back to lessons list');
    navigate('/lessons');
  };
  
  const renderQuestion = () => {
    const question = exercise.questions[currentQuestionIndex];
    
    switch (question.type) {
      case 'multiple-choice':
        return (
          <MultipleChoiceExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
      case 'matching':
        return (
          <DragDropMatchingExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
      case 'word-arrangement':
        return (
          <WordArrangementExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
      case 'section-selection':
        return (
          <SectionSelectionExercise
            question={question}
            onAnswer={handleAnswer}
            disabled={showFeedback}
          />
        );
      default:
        return <p>Unsupported question type</p>;
    }
  };
  
  return (
    <div className="exercise-view">
      {!completed ? (
        <>
          <div className="exercise-header">
            <h2>{exercise.title}</h2>
            <div className="exercise-progress">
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
          
          <div className="exercise-content card">
            {renderQuestion()}
            
            {showFeedback && (
              <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
                <p>
                  {isCorrect 
                    ? currentQuestion.correctFeedback || 'Correct!' 
                    : currentQuestion.incorrectFeedback || 'Try again!'}
                </p>
                {!isCorrect && currentQuestion.explanation && (
                  <p className="feedback-explanation">{currentQuestion.explanation}</p>
                )}
                <button onClick={handleNext} className="primary-btn feedback-btn">
                  {currentQuestionIndex < exercise.questions.length - 1 ? 'Next Question' : 'Finish Exercise'}
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="exercise-completed card">
          <h2>Exercise Completed!</h2>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-number">{score}</span>
              <span className="score-total">/{exercise.questions.length}</span>
            </div>
          </div>
          <p className="completion-message">
            {score === exercise.questions.length 
              ? 'Perfect score! Ka pai! (Well done!)' 
              : `Good effort! You scored ${score} out of ${exercise.questions.length}.`}
          </p>
          
          <button onClick={handleFinish} className="primary-btn finish-btn">
            Back to Lessons
          </button>
        </div>
      )}
    </div>
  );
};

export default ExerciseView;