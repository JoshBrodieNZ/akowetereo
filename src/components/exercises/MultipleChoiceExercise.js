import React, { useState, useEffect } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './MultipleChoiceExercise.css';

const MultipleChoiceExercise = ({ 
  question, 
  onAnswer, 
  disabled, 
  // New props for feedback
  showFeedback, 
  isCorrect, 
  feedback, 
  explanation,
  onNextClick,
  isLastQuestion,
  onRetry,      /** Handler for retrying the current question */
  retryTrigger  /** Trigger to reset local state */
}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  
  // Reset selection when question changes or retry is triggered
  useEffect(() => {
    setSelectedOption(null);
  }, [question, retryTrigger]);
  
  const handleOptionSelect = (option) => {
    if (disabled) return;
    
    setSelectedOption(option);
  };
  
  const handleSubmit = () => {
    if (disabled || selectedOption === null) return;
    
    const isCorrect = selectedOption === question.correctAnswer;
    onAnswer(isCorrect);
  };
  
  return (
    <div className="multiple-choice">
      <div className="question-text">
        <MarkdownWithGlossary text={question.questionText} />
      </div>
      
      {question.image && (
        <div className="question-image-container">
          <img src={question.image} alt="Question visual" className="question-image" />
        </div>
      )}
      
      <div className="options-list">
        {question.options.map((option, index) => (
          <div 
            key={index}
            className={`option ${selectedOption === option ? 'selected' : ''}`}
            onClick={() => handleOptionSelect(option)}
          >
            <div className="option-marker">{String.fromCharCode(65 + index)}</div>
            <div className="option-text">
              <MarkdownWithGlossary text={option} />
            </div>
          </div>
        ))}
      </div>
      
      {/* Feedback Section */}
      {(showFeedback || selectedOption !== null) && (
        <div className={`button-wrapper ${showFeedback ? (isCorrect ? 'correct-feedback' : 'incorrect-feedback') : ''}`}>
          {/* Feedback text - only visible when showFeedback is true */}
          {showFeedback && (
            <div className="feedback-text-wrapper">
              <p className="feedback-text">{feedback}</p>
              {explanation && <p className="feedback-explanation">{explanation}</p>}
            </div>
          )}
          
          {/* Button Logic */}
          {showFeedback ? (
            <div className="button-group" style={{ marginTop: 0 }}>
              {/* Show Retry button if incorrect and handler provided */}
              {!isCorrect && onRetry && (
                <button 
                  className="retry-btn" 
                  onClick={onRetry}
                >
                  Retry
                </button>
              )}
              
              <button 
                className="submit-btn primary-btn"
                onClick={onNextClick}
                style={{ margin: 0 }}
              >
                {!isCorrect ? 'Proceed' : (isLastQuestion ? 'Finish Exercise' : 'Next Question')}
              </button>
            </div>
          ) : (
            <button 
              className="submit-btn primary-btn"
              onClick={handleSubmit}
              disabled={selectedOption === null || disabled}
            >
              Check Answer
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default MultipleChoiceExercise;