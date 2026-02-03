import React, { useState, useEffect } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './TrueFalseExercise.css';

/**
 * TrueFalseExercise - Component for true/false questions
 * 
 * @param {Object} props
 * @param {Object} props.question - The question object with text and correct answer
 * @param {Function} props.onAnswer - Callback when an answer is selected
 * @param {boolean} props.disabled - Whether the exercise is disabled (during feedback)
 * @param {boolean} props.showFeedback - Whether to show feedback
 * @param {boolean} props.isCorrect - Whether the answer was correct
 * @param {string} props.feedback - Feedback text to display
 * @param {string} props.explanation - Explanation text for incorrect answers
 * @param {Function} props.onNextClick - Callback when next button is clicked
 * @param {boolean} props.isLastQuestion - Whether this is the last question
 * @returns {JSX.Element} - Rendered true/false question
 */
const TrueFalseExercise = ({ 
  question, 
  onAnswer, 
  disabled,
  showFeedback,
  isCorrect,
  feedback,
  explanation,
  onNextClick,
  isLastQuestion
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Reset selection when question changes
  useEffect(() => {
    setSelectedAnswer(null);
  }, [question]);

  // Handle clicking a true/false option
  const handleOptionClick = (value) => {
    // Don't allow changes if disabled
    if (disabled) return;
    
    // Set the selected answer
    setSelectedAnswer(value);
  };
  
  // Handle submit button click
  const handleSubmit = () => {
    if (disabled || selectedAnswer === null) return;
    
    // Check if the answer is correct
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    // Notify parent component
    onAnswer(isCorrect);
  };

  return (
    <div className="true-false-exercise">
      <div className="question-text">
        <MarkdownWithGlossary text={question.questionText} />
      </div>
      
      {question.statement && (
        <div className="statement-text">
          <MarkdownWithGlossary text={question.statement} />
        </div>
      )}
      
      <div className="true-false-options">
        <button 
          className={`true-false-option ${selectedAnswer === true ? 'selected' : ''}`}
          onClick={() => handleOptionClick(true)}
          disabled={disabled}
        >
          <div className="option-content">
            <div className="option-icon true-icon">T</div>
            <span className="option-text">True</span>
          </div>
        </button>
        
        <button 
          className={`true-false-option ${selectedAnswer === false ? 'selected' : ''}`}
          onClick={() => handleOptionClick(false)}
          disabled={disabled}
        >
          <div className="option-content">
            <div className="option-icon false-icon">F</div>
            <span className="option-text">False</span>
          </div>
        </button>
      </div>
      
      {/* Single button structure with conditional styling and behavior */}
      <div className={`button-wrapper ${showFeedback ? (isCorrect ? 'correct-feedback' : 'incorrect-feedback') : ''}`}>
        {/* Feedback text - only visible when showFeedback is true */}
        {showFeedback && (
          <div className="feedback-text-wrapper">
            <p className="feedback-text">{feedback}</p>
            {explanation && <p className="feedback-explanation">{explanation}</p>}
          </div>
        )}
        
        {/* The button - same position, different function based on state */}
        <button 
          className="submit-btn primary-btn"
          onClick={showFeedback ? onNextClick : handleSubmit}
          disabled={!showFeedback && (selectedAnswer === null || disabled)}
        >
          {showFeedback 
            ? (isLastQuestion ? 'Finish Exercise' : 'Next Question') 
            : 'Check Answer'}
        </button>
      </div>
    </div>
  );
};

export default TrueFalseExercise;