import React, { useState } from 'react';
import './MultipleChoiceExercise.css';

const MultipleChoiceExercise = ({ question, onAnswer, disabled }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  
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
      <h3 className="question-text">{question.questionText}</h3>
      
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
            <div className="option-text">{option}</div>
          </div>
        ))}
      </div>
      
      <button 
        className="submit-btn primary-btn"
        onClick={handleSubmit}
        disabled={selectedOption === null || disabled}
      >
        Check Answer
      </button>
    </div>
  );
};

export default MultipleChoiceExercise;