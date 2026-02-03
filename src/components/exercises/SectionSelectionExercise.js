import React, { useState, useEffect } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './SectionSelectionExercise.css';

const SectionSelectionExercise = ({ 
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
  const [selectedSection, setSelectedSection] = useState(null);
  const [sections, setSections] = useState([]);
  
  useEffect(() => {
    // Initialize sections when the question changes
    if (question && question.sections) {
      setSections(question.sections);
      setSelectedSection(null);
    }
  }, [question]);
  
  const handleSectionClick = (index) => {
    if (disabled) return;
    
    // Toggle selection
    if (selectedSection === index) {
      setSelectedSection(null);
    } else {
      setSelectedSection(index);
    }
  };
  
  const handleSubmit = () => {
    if (disabled || selectedSection === null) return;
    
    // Check if the selected section is the correct answer
    const isCorrect = selectedSection === question.correctSectionIndex;
    
    onAnswer(isCorrect);
  };
  
  return (
    <div className="section-selection-exercise">
      <div className="question-text">
        <MarkdownWithGlossary text={question.questionText} />
      </div>
      
      {question.instructionText && (
        <div className="instruction-text">
          <MarkdownWithGlossary text={question.instructionText} />
        </div>
      )}
      
      <div className="sentence-container">
        <div className="sentence-sections">
          {sections.map((section, index) => (
            <div 
              key={index}
              className={`sentence-section ${selectedSection === index ? 'selected' : ''}`}
              onClick={() => handleSectionClick(index)}
            >
              <MarkdownWithGlossary text={section} />
            </div>
          ))}
        </div>
      </div>
      
      {selectedSection !== null ? (
        <div className="selection-display">
          <p>You selected: <span className="selected-text"><MarkdownWithGlossary text={sections[selectedSection]} /></span></p>
        </div>
      ) : (
        <div className="selection-display empty">
          <p>Click on a part of the sentence to select it</p>
        </div>
      )}
      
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
          disabled={!showFeedback && (selectedSection === null || disabled)}
        >
          {showFeedback 
            ? (isLastQuestion ? 'Finish Exercise' : 'Next Question') 
            : 'Check Answer'}
        </button>
      </div>
      
      {question.note && (
        <div className="exercise-note">
          <div className="note-label"><strong>Note:</strong></div>
          <MarkdownWithGlossary text={question.note} />
        </div>
      )}
    </div>
  );
};

export default SectionSelectionExercise;