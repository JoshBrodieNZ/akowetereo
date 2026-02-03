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
  isLastQuestion 
}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  
  // Reset selection when question changes
  useEffect(() => {
    setSelectedOption(null);
  }, [question]);
  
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
          disabled={!showFeedback && (selectedOption === null || disabled)}
        >
          {showFeedback 
            ? (isLastQuestion ? 'Finish Exercise' : 'Next Question') 
            : 'Check Answer'}
        </button>
      </div>
    </div>
  );
};

export default MultipleChoiceExercise;