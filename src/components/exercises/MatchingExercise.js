import React, { useState, useEffect } from 'react';
import './MatchingExercise.css';

const MatchingExercise = ({ 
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
  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [matches, setMatches] = useState({});
  const [selectedLeft, setSelectedLeft] = useState(null);
  
  useEffect(() => {
    // Initialize items
    if (question && question.pairs) {
      // Randomize the order of items
      const shuffledLeft = [...question.pairs.map(pair => pair.left)];
      const shuffledRight = [...question.pairs.map(pair => pair.right)];
      
      // Fisher-Yates shuffle algorithm
      for (let i = shuffledLeft.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledLeft[i], shuffledLeft[j]] = [shuffledLeft[j], shuffledLeft[i]];
      }
      
      for (let i = shuffledRight.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledRight[i], shuffledRight[j]] = [shuffledRight[j], shuffledRight[i]];
      }
      
      setLeftItems(shuffledLeft);
      setRightItems(shuffledRight);
      setMatches({});
      setSelectedLeft(null);
    }
  }, [question]);
  
  const handleLeftClick = (item) => {
    if (disabled) return;
    
    // If this item is already matched, unselect it and remove the match
    if (Object.keys(matches).includes(item)) {
      const newMatches = { ...matches };
      delete newMatches[item];
      setMatches(newMatches);
      setSelectedLeft(null);
      return;
    }
    
    // Otherwise toggle selection
    setSelectedLeft(selectedLeft === item ? null : item);
  };
  
  const handleRightClick = (item) => {
    if (disabled || selectedLeft === null) return;
    
    // Check if this right item is already matched
    const isRightMatched = Object.values(matches).includes(item);
    
    // If right item is already matched
    if (isRightMatched) {
      // Find which left item it's matched with
      const matchedLeftItem = Object.keys(matches).find(key => matches[key] === item);
      
      // If clicking on already matched pair, remove the match
      if (matchedLeftItem === selectedLeft) {
        const newMatches = { ...matches };
        delete newMatches[matchedLeftItem];
        setMatches(newMatches);
        setSelectedLeft(null);
        return;
      }
      
      // Otherwise don't allow matching to an already matched right item
      return;
    }
    
    // Create the match
    setMatches({ ...matches, [selectedLeft]: item });
    setSelectedLeft(null);
  };
  
  const handleSubmit = () => {
    if (disabled || Object.keys(matches).length !== question.pairs.length) return;
    
    // Check if all matches are correct
    const isCorrect = question.pairs.every(pair => {
      return matches[pair.left] === pair.right;
    });
    
    onAnswer(isCorrect);
  };
  
  return (
    <div className="matching-exercise">
      <h3 className="question-text">{question.questionText}</h3>
      
      <div className="matching-container">
        <div className="items-column left-column">
          {leftItems.map((item, index) => {
            const isMatched = Object.keys(matches).includes(item);
            const matchedRight = isMatched ? matches[item] : null;
            const matchLabel = isMatched ? rightItems.indexOf(matchedRight) + 1 : null;
            
            return (
              <div 
                key={`left-${index}`}
                className={`match-item left-item ${selectedLeft === item ? 'selected' : ''} ${isMatched ? 'matched' : ''}`}
                onClick={() => handleLeftClick(item)}
              >
                {isMatched && <span className="match-badge">{matchLabel}</span>}
                {item}
              </div>
            );
          })}
        </div>
        
        <div className="matching-lines"></div>
        
        <div className="items-column right-column">
          {rightItems.map((item, index) => {
            const isMatched = Object.values(matches).includes(item);
            const matchIndex = index + 1; // 1-based index for display
            
            return (
              <div 
                key={`right-${index}`}
                className={`match-item right-item ${isMatched ? 'matched' : ''}`}
                onClick={() => handleRightClick(item)}
              >
                {isMatched && <span className="match-badge">{matchIndex}</span>}
                {item}
              </div>
            );
          })}
        </div>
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
          disabled={!showFeedback && (Object.keys(matches).length !== question.pairs.length || disabled)}
        >
          {showFeedback 
            ? (isLastQuestion ? 'Finish Exercise' : 'Next Question') 
            : 'Check Answers'}
        </button>
      </div>
    </div>
  );
};

export default MatchingExercise;