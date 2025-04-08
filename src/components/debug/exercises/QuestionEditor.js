import React, { useState, useEffect } from 'react';
import './QuestionEditor.css';

const QuestionEditor = ({ question, onUpdate }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  
  // Initialize the question state when the component mounts or the question prop changes significantly
  useEffect(() => {
    if (question) {
      setCurrentQuestion(JSON.parse(JSON.stringify(question)));
    }
  }, [question && question.id, question && question.type]);
  
  if (!currentQuestion) {
    return <div>Loading...</div>;
  }
  
  // Handle input change for simple fields
  const handleInputChange = (field, value) => {
    const updatedQuestion = { ...currentQuestion };
    updatedQuestion[field] = value;
    setCurrentQuestion(updatedQuestion);
    
    // Add debounce to reduce update frequency
    // This is a simple debounce using setTimeout
    if (window.updateTimeout) {
      clearTimeout(window.updateTimeout);
    }
    
    window.updateTimeout = setTimeout(() => {
      onUpdate(updatedQuestion);
    }, 300);
  };
  
  // Handle change for array items
  const handleArrayItemChange = (field, index, value) => {
    const updatedQuestion = { ...currentQuestion };
    updatedQuestion[field][index] = value;
    setCurrentQuestion(updatedQuestion);
    
    // Add debounce to reduce update frequency
    if (window.updateTimeout) {
      clearTimeout(window.updateTimeout);
    }
    
    window.updateTimeout = setTimeout(() => {
      onUpdate(updatedQuestion);
    }, 300);
  };
  
  // Handle adding a new array item
  const handleAddArrayItem = (field) => {
    const updatedQuestion = { ...currentQuestion };
    
    if (field === 'options') {
      updatedQuestion.options.push(`Option ${updatedQuestion.options.length + 1}`);
    } else if (field === 'words') {
      updatedQuestion.words.push(`Word${updatedQuestion.words.length + 1}`);
    } else if (field === 'sections') {
      updatedQuestion.sections.push(`Section ${updatedQuestion.sections.length + 1}`);
    }
    
    setCurrentQuestion(updatedQuestion);
    onUpdate(updatedQuestion);
  };
  
  // Handle removing an array item
  const handleRemoveArrayItem = (field, index) => {
    const updatedQuestion = { ...currentQuestion };
    updatedQuestion[field].splice(index, 1);
    
    // If removing the correct answer, update correctAnswer or correctSectionIndex
    if (field === 'options' && updatedQuestion.correctAnswer === question.options[index]) {
      updatedQuestion.correctAnswer = updatedQuestion.options[0] || '';
    } else if (field === 'sections' && updatedQuestion.correctSectionIndex === index) {
      updatedQuestion.correctSectionIndex = 0;
    }
    
    setCurrentQuestion(updatedQuestion);
    onUpdate(updatedQuestion);
  };
  
  // Handle pair change for matching questions
  const handlePairChange = (index, side, value) => {
    const updatedQuestion = { ...currentQuestion };
    updatedQuestion.pairs[index][side] = value;
    setCurrentQuestion(updatedQuestion);
    
    // Add debounce to reduce update frequency
    if (window.updateTimeout) {
      clearTimeout(window.updateTimeout);
    }
    
    window.updateTimeout = setTimeout(() => {
      onUpdate(updatedQuestion);
    }, 300);
  };
  
  // Handle adding a pair for matching questions
  const handleAddPair = () => {
    const updatedQuestion = { ...currentQuestion };
    updatedQuestion.pairs.push({ left: 'New item', right: 'New definition' });
    setCurrentQuestion(updatedQuestion);
    onUpdate(updatedQuestion);
  };
  
  // Handle removing a pair for matching questions
  const handleRemovePair = (index) => {
    const updatedQuestion = { ...currentQuestion };
    updatedQuestion.pairs.splice(index, 1);
    setCurrentQuestion(updatedQuestion);
    onUpdate(updatedQuestion);
  };
  
  // Render editor based on question type
  const renderQuestionTypeEditor = () => {
    switch (currentQuestion.type) {
      case 'multiple-choice':
        return (
          <div className="multiple-choice-editor">
            <div className="form-group">
              <label>Options:</label>
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="array-item-editor">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleArrayItemChange('options', index, e.target.value)}
                  />
                  <div className="item-controls">
                    <input
                      type="radio"
                      checked={currentQuestion.correctAnswer === option}
                      onChange={() => handleInputChange('correctAnswer', option)}
                      title="Set as correct answer"
                    />
                    <button 
                      className="remove-item-btn"
                      onClick={() => handleRemoveArrayItem('options', index)}
                      title="Remove option"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
              <button 
                className="add-item-btn"
                onClick={() => handleAddArrayItem('options')}
              >
                + Add Option
              </button>
            </div>
            
            <div className="form-group">
              <label htmlFor="mc-correct-feedback">Correct Feedback:</label>
              <textarea
                id="mc-correct-feedback"
                value={currentQuestion.correctFeedback || ''}
                onChange={(e) => handleInputChange('correctFeedback', e.target.value)}
                rows={2}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="mc-incorrect-feedback">Incorrect Feedback:</label>
              <textarea
                id="mc-incorrect-feedback"
                value={currentQuestion.incorrectFeedback || ''}
                onChange={(e) => handleInputChange('incorrectFeedback', e.target.value)}
                rows={2}
              />
            </div>
            
            {currentQuestion.explanation !== undefined && (
              <div className="form-group">
                <label htmlFor="mc-explanation">Explanation (Optional):</label>
                <textarea
                  id="mc-explanation"
                  value={currentQuestion.explanation || ''}
                  onChange={(e) => handleInputChange('explanation', e.target.value)}
                  rows={3}
                />
              </div>
            )}
          </div>
        );
        
      case 'matching':
        return (
          <div className="matching-editor">
            <div className="form-group">
              <label>Matching Pairs:</label>
              {currentQuestion.pairs.map((pair, index) => (
                <div key={index} className="matching-pair-editor">
                  <div className="pair-inputs">
                    <input
                      type="text"
                      value={pair.left}
                      onChange={(e) => handlePairChange(index, 'left', e.target.value)}
                      placeholder="Left item"
                      className="left-input"
                    />
                    <span className="pair-separator">↔</span>
                    <input
                      type="text"
                      value={pair.right}
                      onChange={(e) => handlePairChange(index, 'right', e.target.value)}
                      placeholder="Right item"
                      className="right-input"
                    />
                  </div>
                  <button 
                    className="remove-pair-btn"
                    onClick={() => handleRemovePair(index)}
                    title="Remove pair"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button 
                className="add-item-btn"
                onClick={handleAddPair}
              >
                + Add Pair
              </button>
            </div>
            
            <div className="form-group">
              <label htmlFor="matching-correct-feedback">Correct Feedback:</label>
              <textarea
                id="matching-correct-feedback"
                value={currentQuestion.correctFeedback || ''}
                onChange={(e) => handleInputChange('correctFeedback', e.target.value)}
                rows={2}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="matching-incorrect-feedback">Incorrect Feedback:</label>
              <textarea
                id="matching-incorrect-feedback"
                value={currentQuestion.incorrectFeedback || ''}
                onChange={(e) => handleInputChange('incorrectFeedback', e.target.value)}
                rows={2}
              />
            </div>
          </div>
        );
        
      case 'word-arrangement':
        return (
          <div className="word-arrangement-editor">
            <div className="form-group">
              <label htmlFor="wa-source-text">Source Text:</label>
              <textarea
                id="wa-source-text"
                value={currentQuestion.sourceText || ''}
                onChange={(e) => handleInputChange('sourceText', e.target.value)}
                rows={2}
                placeholder="Original sentence to translate"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="wa-target-language">Target Language:</label>
              <input
                id="wa-target-language"
                type="text"
                value={currentQuestion.targetLanguage || ''}
                onChange={(e) => handleInputChange('targetLanguage', e.target.value)}
                placeholder="e.g., English or te reo Māori"
              />
            </div>
            
            <div className="form-group">
              <label>Words to Arrange:</label>
              {currentQuestion.words.map((word, index) => (
                <div key={index} className="array-item-editor">
                  <input
                    type="text"
                    value={word}
                    onChange={(e) => handleArrayItemChange('words', index, e.target.value)}
                  />
                  <button 
                    className="remove-item-btn"
                    onClick={() => handleRemoveArrayItem('words', index)}
                    title="Remove word"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button 
                className="add-item-btn"
                onClick={() => handleAddArrayItem('words')}
              >
                + Add Word
              </button>
            </div>
            
            <div className="form-group">
              <label htmlFor="wa-correct-sentence">Correct Sentence:</label>
              <textarea
                id="wa-correct-sentence"
                value={currentQuestion.correctSentence || ''}
                onChange={(e) => handleInputChange('correctSentence', e.target.value)}
                rows={2}
                placeholder="Words in the correct order"
              />
              <div className="form-help-text">
                Enter the words in the correct order, separated by spaces
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="wa-correct-feedback">Correct Feedback:</label>
              <textarea
                id="wa-correct-feedback"
                value={currentQuestion.correctFeedback || ''}
                onChange={(e) => handleInputChange('correctFeedback', e.target.value)}
                rows={2}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="wa-incorrect-feedback">Incorrect Feedback:</label>
              <textarea
                id="wa-incorrect-feedback"
                value={currentQuestion.incorrectFeedback || ''}
                onChange={(e) => handleInputChange('incorrectFeedback', e.target.value)}
                rows={2}
              />
            </div>
          </div>
        );
        
      case 'section-selection':
        return (
          <div className="section-selection-editor">
            <div className="form-group">
              <label htmlFor="ss-instruction-text">Instruction Text:</label>
              <textarea
                id="ss-instruction-text"
                value={currentQuestion.instructionText || ''}
                onChange={(e) => handleInputChange('instructionText', e.target.value)}
                rows={2}
                placeholder="Instructions for the student"
              />
            </div>
            
            <div className="form-group">
              <label>Sentence Sections:</label>
              {currentQuestion.sections.map((section, index) => (
                <div key={index} className="array-item-editor">
                  <input
                    type="text"
                    value={section}
                    onChange={(e) => handleArrayItemChange('sections', index, e.target.value)}
                  />
                  <div className="item-controls">
                    <input
                      type="radio"
                      checked={currentQuestion.correctSectionIndex === index}
                      onChange={() => handleInputChange('correctSectionIndex', index)}
                      title="Set as correct section"
                    />
                    <button 
                      className="remove-item-btn"
                      onClick={() => handleRemoveArrayItem('sections', index)}
                      title="Remove section"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
              <div className="form-help-text">
                Select the radio button next to the correct section
              </div>
              <button 
                className="add-item-btn"
                onClick={() => handleAddArrayItem('sections')}
              >
                + Add Section
              </button>
            </div>
            
            <div className="form-group">
              <label htmlFor="ss-note">Note (Optional):</label>
              <textarea
                id="ss-note"
                value={currentQuestion.note || ''}
                onChange={(e) => handleInputChange('note', e.target.value)}
                rows={2}
                placeholder="Additional information about this question"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="ss-correct-feedback">Correct Feedback:</label>
              <textarea
                id="ss-correct-feedback"
                value={currentQuestion.correctFeedback || ''}
                onChange={(e) => handleInputChange('correctFeedback', e.target.value)}
                rows={2}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="ss-incorrect-feedback">Incorrect Feedback:</label>
              <textarea
                id="ss-incorrect-feedback"
                value={currentQuestion.incorrectFeedback || ''}
                onChange={(e) => handleInputChange('incorrectFeedback', e.target.value)}
                rows={2}
              />
            </div>
          </div>
        );

      case 'true-false':
        return (
          <div className="true-false-editor">
            <div className="form-group">
              <label htmlFor="tf-statement">Statement:</label>
              <textarea
                id="tf-statement"
                value={currentQuestion.statement || ''}
                onChange={(e) => handleInputChange('statement', e.target.value)}
                rows={3}
                placeholder="Enter a statement that is either true or false"
              />
            </div>

            <div className="form-group">
              <label>Correct Answer:</label>
              <div className="radio-options">
                <label>
                  <input
                    type="radio"
                    checked={currentQuestion.correctAnswer === true}
                    onChange={() => handleInputChange('correctAnswer', true)}
                    name="correctAnswer"
                  />
                  True
                </label>
                <label>
                  <input
                    type="radio"
                    checked={currentQuestion.correctAnswer === false}
                    onChange={() => handleInputChange('correctAnswer', false)}
                    name="correctAnswer"
                  />
                  False
                </label>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="tf-correct-feedback">Correct Feedback:</label>
              <textarea
                id="tf-correct-feedback"
                value={currentQuestion.correctFeedback || ''}
                onChange={(e) => handleInputChange('correctFeedback', e.target.value)}
                rows={2}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="tf-incorrect-feedback">Incorrect Feedback:</label>
              <textarea
                id="tf-incorrect-feedback"
                value={currentQuestion.incorrectFeedback || ''}
                onChange={(e) => handleInputChange('incorrectFeedback', e.target.value)}
                rows={2}
              />
            </div>
          </div>
        );
        
      default:
        return <div>Unsupported question type: {currentQuestion.type}</div>;
    }
  };


  
  return (
    <div className="question-editor">
      <h3>Editing Question</h3>
      
      <div className="form-group">
        <label htmlFor="question-type">Question Type:</label>
        <select
          id="question-type"
          value={currentQuestion.type}
          onChange={(e) => handleInputChange('type', e.target.value)}
        >
          <option value="multiple-choice">Multiple Choice</option>
          <option value="matching">Matching</option>
          <option value="word-arrangement">Word Arrangement</option>
          <option value="section-selection">Section Selection</option>
          <option value="true-false">True/False</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="question-text">Question Text:</label>
        <textarea
          id="question-text"
          value={currentQuestion.type === 'true-false' ? 'Is this statement true or false?' : currentQuestion.questionText}
          onChange={(e) => {
            if (currentQuestion.type !== 'true-false') {
              handleInputChange('questionText', e.target.value);
            }
          }}
          rows={3}
          disabled={currentQuestion.type === 'true-false'}
        />
        {currentQuestion.type === 'true-false' && (
          <div className="field-help">
            For true/false questions, this text is fixed. Edit the statement below instead.
          </div>
        )}
      </div>
      
      {renderQuestionTypeEditor()}
    </div>
  );
};

export default QuestionEditor;