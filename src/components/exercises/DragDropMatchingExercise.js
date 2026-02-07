import React, { useState, useEffect, useRef } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './DragDropMatchingExercise.css';

const DragDropMatchingExercise = ({ 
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
  onRetry,
  retryTrigger
}) => {
  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [answerBank, setAnswerBank] = useState([]);
  const [matches, setMatches] = useState({});
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragSource, setDragSource] = useState(null);
  
  // For click-to-match functionality
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const selectedAnswerRef = useRef(null);
  
  useEffect(() => {
    // Initialize items
    if (question && question.pairs) {
      // For left items, keep original order 
      const shuffledLeft = [...question.pairs.map(pair => pair.left)];
      
      // Randomize the right items as the answer bank
      const shuffledRight = [...question.pairs.map(pair => pair.right)];
      
      // Fisher-Yates shuffle algorithm
      for (let i = shuffledRight.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledRight[i], shuffledRight[j]] = [shuffledRight[j], shuffledRight[i]];
      }
      
      setLeftItems(shuffledLeft);
      setRightItems(Array(shuffledLeft.length).fill(null)); // Empty slots for answers
      setAnswerBank(shuffledRight); // Initial answer bank
      setMatches({});
    }
  }, [question, retryTrigger]);
  
  // Handle drag start from answer bank
  const handleDragStart = (item, sourceType, index) => {
    if (disabled) return;
    
    // Clear any click selection when starting to drag
    setSelectedAnswerIndex(null);
    
    setDraggedItem(item);
    setDragSource({ type: sourceType, index });
  };
  
  // Handle drag over to prevent default behavior
  const handleDragOver = (e, targetType, index) => {
    e.preventDefault();
    
    // Add visual indicator for valid drop target
    if (targetType === 'right' && !rightItems[index]) {
      e.currentTarget.classList.add('drag-over');
    }
  };
  
  // Handle drag leave for styling
  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };
  
  // Handle drop on target
  const handleDrop = (e, targetType, index) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    if (disabled || !draggedItem) return;
    
    // Only allow dropping into empty slots in the right column
    if (targetType === 'right' && !rightItems[index]) {
      const newRightItems = [...rightItems];
      const newAnswerBank = [...answerBank];
      
      // If dragging from answer bank
      if (dragSource.type === 'answer') {
        // Remove from answer bank
        newAnswerBank.splice(dragSource.index, 1);
        
        // Add to right items
        newRightItems[index] = draggedItem;
        
        // Update match
        const newMatches = { ...matches };
        newMatches[leftItems[index]] = draggedItem;
        
        setRightItems(newRightItems);
        setAnswerBank(newAnswerBank);
        setMatches(newMatches);
      }
      // If dragging from another right position
      else if (dragSource.type === 'right') {
        // Remove from previous position
        newRightItems[dragSource.index] = null;
        
        // Add to new position
        newRightItems[index] = draggedItem;
        
        // Update matches
        const newMatches = { ...matches };
        
        // Remove old match
        delete newMatches[leftItems[dragSource.index]];
        
        // Add new match
        newMatches[leftItems[index]] = draggedItem;
        
        setRightItems(newRightItems);
        setMatches(newMatches);
      }
    }
    
    // Reset drag state
    setDraggedItem(null);
    setDragSource(null);
  };
  
  // Handle dropping back to answer bank (returning an answer)
  const handleDropToBank = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    if (disabled || !draggedItem || dragSource.type !== 'right') return;
    
    // Return item to answer bank
    const newRightItems = [...rightItems];
    const newAnswerBank = [...answerBank];
    
    // Remove from right items
    newRightItems[dragSource.index] = null;
    
    // Add back to answer bank
    newAnswerBank.push(draggedItem);
    
    // Update matches
    const newMatches = { ...matches };
    delete newMatches[leftItems[dragSource.index]];
    
    setRightItems(newRightItems);
    setAnswerBank(newAnswerBank);
    setMatches(newMatches);
    
    // Reset drag state
    setDraggedItem(null);
    setDragSource(null);
  };
  
  // Handle clicking to return an item to the answer bank
  const handleRemoveMatch = (index) => {
    if (disabled) return;
    
    const item = rightItems[index];
    if (!item) return;
    
    const newRightItems = [...rightItems];
    const newAnswerBank = [...answerBank];
    
    // Remove from right items
    newRightItems[index] = null;
    
    // Add back to answer bank
    newAnswerBank.push(item);
    
    // Update matches
    const newMatches = { ...matches };
    delete newMatches[leftItems[index]];
    
    setRightItems(newRightItems);
    setAnswerBank(newAnswerBank);
    setMatches(newMatches);
    
    // Clear any selection
    setSelectedAnswerIndex(null);
  };
  
  // Handle clicking on an answer in the answer bank
  const handleAnswerClick = (item, index) => {
    if (disabled) return;
    
    // If the same item is clicked again, deselect it
    if (selectedAnswerIndex === index) {
      setSelectedAnswerIndex(null);
      return;
    }
    
    // Otherwise, select this answer
    setSelectedAnswerIndex(index);
    selectedAnswerRef.current = item;
  };
  
  // Handle clicking on a right slot (destination)
  const handleRightSlotClick = (index) => {
    if (disabled || selectedAnswerIndex === null) return;
    
    // Only allow clicking on empty slots
    if (rightItems[index] !== null) return;
    
    // Place the selected answer in this slot
    const selectedItem = selectedAnswerRef.current;
    
    const newRightItems = [...rightItems];
    const newAnswerBank = [...answerBank];
    
    // Add to right items
    newRightItems[index] = selectedItem;
    
    // Remove from answer bank
    newAnswerBank.splice(selectedAnswerIndex, 1);
    
    // Update match
    const newMatches = { ...matches };
    newMatches[leftItems[index]] = selectedItem;
    
    setRightItems(newRightItems);
    setAnswerBank(newAnswerBank);
    setMatches(newMatches);
    
    // Clear selection
    setSelectedAnswerIndex(null);
    selectedAnswerRef.current = null;
  };
  
  const handleSubmit = () => {
    if (disabled || Object.keys(matches).length !== question.pairs.length) return;
    
    // Check if all matches are correct
    const isCorrect = question.pairs.every(pair => {
      return matches[pair.left] === pair.right;
    });
    
    onAnswer(isCorrect);
  };
  
  const isComplete = Object.keys(matches).length === question.pairs.length;
  
  return (
    <div className="drag-drop-matching-exercise">
      <div className="question-text">
        <MarkdownWithGlossary text={question.questionText} />
      </div>
      
      <div className="matching-container">
        <div className="matching-columns">
          {/* Create a row for each pair to ensure perfect alignment */}
          {leftItems.map((leftItem, index) => {
            const rightItem = rightItems[index];
            return (
              <div key={`row-${index}`} className="match-row">
                {/* Left item */}
                <div className="match-item left-item">
                  <MarkdownWithGlossary text={leftItem} />
                </div>
                
                {/* Right drop area */}
                <div 
                  className={`match-item right-item ${!rightItem ? 'empty' : 'filled'} ${!rightItem && selectedAnswerIndex !== null ? 'clickable' : ''}`}
                  onDragOver={(e) => handleDragOver(e, 'right', index)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, 'right', index)}
                  onClick={() => handleRightSlotClick(index)}
                  aria-label={`Drop zone for matching ${leftItem}`}
                >
                  {rightItem ? (
                    <div 
                      className="draggable-item"
                      draggable={!disabled}
                      onDragStart={() => handleDragStart(rightItem, 'right', index)}
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent triggering parent's onClick
                        handleRemoveMatch(index);
                      }}
                    >
                      <MarkdownWithGlossary text={rightItem} />
                      <span className="drag-hint">✖</span>
                    </div>
                  ) : (
                    <div className="drop-placeholder">
                      {selectedAnswerIndex !== null ? 'Click to place here' : 'Tap answer, then here'}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Answer bank at the bottom */}
      <div 
        className="answer-bank"
        onDragOver={(e) => {
          e.preventDefault();
          if (dragSource && dragSource.type === 'right') {
            e.currentTarget.classList.add('drag-over');
          }
        }}
        onDragLeave={(e) => {
          e.currentTarget.classList.remove('drag-over');
        }}
        onDrop={handleDropToBank}
      >
        <h4 className="answer-bank-title">Available Answers</h4>
        <div className="answer-items">
          {answerBank.map((item, index) => (
            <div 
              key={`answer-${index}`}
              className={`answer-item ${selectedAnswerIndex === index ? 'selected' : ''}`}
              draggable={!disabled}
              onDragStart={() => handleDragStart(item, 'answer', index)}
              onClick={() => handleAnswerClick(item, index)}
            >
              <MarkdownWithGlossary text={item} />
              <span className="drag-hint">☰</span>
              {selectedAnswerIndex === index && <span className="selection-indicator" aria-hidden="true">✓</span>}
            </div>
          ))}
          {answerBank.length === 0 && (
            <div className="empty-bank-message">All answers have been used</div>
          )}
        </div>
      </div>
      
      {/* Single button structure with conditional styling and behavior */}
      {(showFeedback || isComplete) && (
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
              disabled={!isComplete || disabled}
            >
              Check Answers
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default DragDropMatchingExercise;