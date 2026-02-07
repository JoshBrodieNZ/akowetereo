import React, { useState, useEffect } from 'react';
import { useProgress } from '../../hooks/useProgress';
import { useExercises } from '../../contexts/ExerciseContext';
import ExerciseView from '../exercises/ExerciseView';
import './ExerciseInLesson.css';

/**
 * Component for rendering exercises within the lesson flow
 * 
 * @param {string} exerciseId - ID of the exercise to embed
 * @param {string} context - Optional context text to display before the exercise
 * @param {string} instructionOverride - Optional custom instructions for this instance
 * @param {function} onComplete - Callback when exercise is completed - receives only the score
 * @param {function} onContinue - Callback to continue to next slide after completion
 */
function ExerciseInLesson({ exerciseId, context, instructionOverride, onComplete, onContinue }) {
  const { getExerciseInLessonStatus } = useProgress();
  const { exercises } = useExercises();
  const [completed, setCompleted] = useState(false);
  const [hasShownExercise, setHasShownExercise] = useState(false);
  
  // Check if this exercise was previously completed
  useEffect(() => {
    // Reset state when exercise changes
    setCompleted(false);
    setHasShownExercise(false);
    
    // Check if this exercise is already completed
    if (exerciseId) {
      const status = getExerciseInLessonStatus(null, exerciseId);
      if (status && status.completed) {
        console.log('ExerciseInLesson: Exercise already completed:', exerciseId);
      }
    }
  }, [exerciseId, getExerciseInLessonStatus, setCompleted]);
  
  // Get the exercise data from context
  const exercise = exercises.find(ex => ex.id === exerciseId);
  
  console.log('ExerciseInLesson: Rendering exercise:', { exerciseId, found: !!exercise });
  
  if (!exercise) {
    return <div className="error-message">Exercise with ID "{exerciseId}" not found</div>;
  }
  
  // Handle completion of the exercise - from ExerciseView
  const handleExerciseComplete = (score) => {
    // Convert to number to ensure it's numeric
    const numericScore = Number(score);
    console.log(`ExerciseInLesson: Exercise completed with score: ${numericScore} (${typeof numericScore})`);
    
    // Mark as completed
    setCompleted(true);
    setHasShownExercise(true);
    
    // Call the parent's onComplete with JUST the score - parent will add context
    if (onComplete) {
      console.log(`ExerciseInLesson: Calling parent onComplete with score=${numericScore}`);
      onComplete(numericScore);
    }
    
    // Auto-continue to the next slide
    if (onContinue) {
      console.log('ExerciseInLesson: Auto-continuing to next slide');
      onContinue();
    }
  };
  
  return (
    <div className="exercise-in-lesson">
      {context && (
        <div className="exercise-context">
          <p>{context}</p>
        </div>
      )}
      
      <ExerciseView 
        exercise={exercise}
        customInstructions={instructionOverride}
        onComplete={handleExerciseComplete}
        onSkip={onContinue}
        embedMode={true}
        hideTitle={true} /* Hide redundant title */
        key={`exercise-${exerciseId}-${hasShownExercise}`}
      />
    </div>
  );
}

export default ExerciseInLesson;