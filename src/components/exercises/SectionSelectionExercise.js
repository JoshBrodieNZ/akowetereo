import React, { useState, useEffect } from 'react';
import './SectionSelectionExercise.css';

const SectionSelectionExercise = ({ question, onAnswer, disabled }) => {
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
      <h3 className="question-text">{question.questionText}</h3>
      
      {question.instructionText && (
        <p className="instruction-text">{question.instructionText}</p>
      )}
      
      <div className="sentence-container">
        <div className="sentence-sections">
          {sections.map((section, index) => (
            <div 
              key={index}
              className={`sentence-section ${selectedSection === index ? 'selected' : ''}`}
              onClick={() => handleSectionClick(index)}
            >
              {section}
            </div>
          ))}
        </div>
      </div>
      
      {selectedSection !== null ? (
        <div className="selection-display">
          <p>You selected: <span className="selected-text">{sections[selectedSection]}</span></p>
        </div>
      ) : (
        <div className="selection-display empty">
          <p>Click on a part of the sentence to select it</p>
        </div>
      )}
      
      <button 
        className="submit-btn primary-btn"
        onClick={handleSubmit}
        disabled={selectedSection === null || disabled}
      >
        Check Answer
      </button>
      
      {question.note && (
        <div className="exercise-note">
          <p><strong>Note:</strong> {question.note}</p>
        </div>
      )}
    </div>
  );
};

export default SectionSelectionExercise;