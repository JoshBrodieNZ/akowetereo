import React from 'react';
import ExerciseInLesson from '../../lessons/ExerciseInLesson';
import './ElementStyles.css';

/**
 * ExerciseElement - Component to render an exercise reference within a lesson
 * 
 * @param {Object} props
 * @param {string} props.exerciseId - ID of the exercise to embed
 * @param {string} [props.context] - Optional context text to display before the exercise
 * @param {string} [props.instructionOverride] - Optional custom instructions for this instance
 * @param {string} [props.className=''] - Optional CSS class for styling
 * @param {string} [props.lessonId] - ID of the lesson containing this exercise (for progress tracking)
 * @param {Function} [props.onComplete] - Callback when exercise is completed (expects lessonId, exerciseId, score)
 * @param {Function} [props.onContinue] - Callback when continue is clicked after exercise
 * @returns {JSX.Element} - The rendered exercise element
 */
const ExerciseElement = ({ 
  exerciseId, 
  context, 
  instructionOverride, 
  className = '',
  lessonId,
  onComplete,
  onContinue
}) => {
  if (!exerciseId) {
    return (
      <div className={`exercise-element error ${className}`}>
        <p>Error: Exercise ID is required</p>
      </div>
    );
  }

  // This function will be called by ExerciseInLesson with only the score parameter
  const handleExerciseComplete = (score) => {
    // Convert to number to ensure it's numeric
    const numericScore = Number(score);
    console.log(`ExerciseElement: Exercise ${exerciseId} completed with score: ${numericScore} (${typeof numericScore})`);
    
    // If the parent has provided a completion callback, call it with lessonId, exerciseId, score
    if (onComplete && lessonId) {
      console.log(`ExerciseElement: Calling parent with lessonId=${lessonId}, exerciseId=${exerciseId}, score=${numericScore}`);
      onComplete(lessonId, exerciseId, numericScore);
    }
  };

  return (
    <div className={`exercise-element ${className}`}>
      <ExerciseInLesson
        exerciseId={exerciseId}
        context={context}
        instructionOverride={instructionOverride}
        onComplete={handleExerciseComplete}
        onContinue={onContinue}
      />
    </div>
  );
};

export default ExerciseElement;