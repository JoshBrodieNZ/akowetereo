import React, { useState, useEffect } from 'react';
import './WordArrangementExercise.css';

const WordArrangementExercise = ({ question, onAnswer, disabled }) => {
  const [wordBank, setWordBank] = useState([]);
  const [arrangement, setArrangement] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragSourceIndex, setDragSourceIndex] = useState(null);
  const [dragSourceType, setDragSourceType] = useState(null);
  
  useEffect(() => {
    // Initialize words when the question changes
    if (question && question.words) {
      // Randomize the order of words
      const shuffledWords = [...question.words];
      
      // Fisher-Yates shuffle algorithm
      for (let i = shuffledWords.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledWords[i], shuffledWords[j]] = [shuffledWords[j], shuffledWords[i]];
      }
      
      setWordBank(shuffledWords);
      setArrangement([]);
    }
  }, [question]);
  
  // Handle drag start
  const handleDragStart = (word, index, sourceType) => {
    if (disabled) return;
    
    setDraggedItem(word);
    setDragSourceIndex(index);
    setDragSourceType(sourceType);
  };
  
  // Handle drag over to enable dropping
  const handleDragOver = (e, targetType, index) => {
    e.preventDefault();
    
    // Add visual indicator
    if ((targetType === 'arrangement' && dragSourceType === 'bank') || 
        (targetType === 'arrangement' && dragSourceType === 'arrangement')) {
      e.currentTarget.classList.add('drag-over');
    }
  };
  
  // Handle drag leave for styling
  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };
  
  // Handle dropping a word
  const handleDrop = (e, targetType, targetIndex) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    if (disabled || !draggedItem) return;
    
    // If dropping from word bank to arrangement
    if (dragSourceType === 'bank' && targetType === 'arrangement') {
      // Add to arrangement
      const newArrangement = [...arrangement];
      
      // If dropping between words
      if (targetIndex !== undefined) {
        newArrangement.splice(targetIndex, 0, draggedItem);
      } else {
        // Dropping at the end
        newArrangement.push(draggedItem);
      }
      
      // Remove from word bank
      const newWordBank = wordBank.filter((_, idx) => idx !== dragSourceIndex);
      
      setArrangement(newArrangement);
      setWordBank(newWordBank);
    }
    // If reordering within arrangement
    else if (dragSourceType === 'arrangement' && targetType === 'arrangement') {
      const newArrangement = [...arrangement];
      
      // Remove from original position
      const [removed] = newArrangement.splice(dragSourceIndex, 1);
      
      // Target index might need adjustment if moving within the same container
      let adjustedTargetIndex = targetIndex;
      if (dragSourceIndex < targetIndex) {
        adjustedTargetIndex--;
      }
      
      // Add to new position
      newArrangement.splice(adjustedTargetIndex, 0, removed);
      
      setArrangement(newArrangement);
    }
    
    // Reset drag state
    setDraggedItem(null);
    setDragSourceIndex(null);
    setDragSourceType(null);
  };
  
  // Handle clicking on a word in the word bank (mobile-friendly)
  const handleWordBankItemClick = (word, index) => {
    if (disabled) return;
    
    // Add the word to the end of the arrangement
    const newArrangement = [...arrangement, word];
    
    // Remove from word bank
    const newWordBank = [...wordBank];
    newWordBank.splice(index, 1);
    
    setArrangement(newArrangement);
    setWordBank(newWordBank);
  };
  
  // Handle clicking between words to create a drop spot
  const handleArrangementGapClick = (index) => {
    if (disabled || wordBank.length === 0) return;
    
    // We'll open a small menu or indicator showing this is a valid drop spot
    // This is just a visual cue - actual dropping is handled by the drag and drop handlers
    const gapElements = document.querySelectorAll('.word-gap');
    
    // Remove any existing active class
    gapElements.forEach(el => el.classList.remove('active'));
    
    // Add active class to the clicked gap
    if (gapElements[index]) {
      gapElements[index].classList.add('active');
      
      // Auto-remove after a short delay
      setTimeout(() => {
        if (gapElements[index]) {
          gapElements[index].classList.remove('active');
        }
      }, 2000);
    }
  };
  
  // Handle dropping back to word bank
  const handleDropToBank = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    if (disabled || !draggedItem || dragSourceType !== 'arrangement') return;
    
    // Add back to word bank
    const newWordBank = [...wordBank, draggedItem];
    
    // Remove from arrangement
    const newArrangement = arrangement.filter((_, idx) => idx !== dragSourceIndex);
    
    setArrangement(newArrangement);
    setWordBank(newWordBank);
    
    // Reset drag state
    setDraggedItem(null);
    setDragSourceIndex(null);
    setDragSourceType(null);
  };
  
  // Handle clicking to remove a word from arrangement
  const handleRemoveWord = (index) => {
    if (disabled) return;
    
    const wordToRemove = arrangement[index];
    
    // Add back to word bank
    const newWordBank = [...wordBank, wordToRemove];
    
    // Remove from arrangement
    const newArrangement = arrangement.filter((_, idx) => idx !== index);
    
    setArrangement(newArrangement);
    setWordBank(newWordBank);
  };
  
  // Handle submission
  const handleSubmit = () => {
    if (disabled || arrangement.length !== question.words.length) return;
    
    // Create the sentence from the arrangement
    const userSentence = arrangement.join(' ');
    
    // Compare with the correct sentence
    const isCorrect = userSentence === question.correctSentence;
    
    onAnswer(isCorrect);
  };
  
  return (
    <div className="word-arrangement-exercise">
      <h3 className="question-text">{question.questionText}</h3>
      
      {question.targetLanguage && (
        <div className="target-language">
          <span className="target-label">Translate to: </span>
          <span className="target-value">{question.targetLanguage}</span>
        </div>
      )}
      
      {question.sourceText && (
        <div className="source-text">
          <p>{question.sourceText}</p>
        </div>
      )}
      
      <div className="arrangement-container">
        <h4 className="arrangement-label">Arrange the words in the correct order:</h4>
        
        <div 
          className="sentence-arrangement"
          onDragOver={(e) => {
            e.preventDefault();
            if (dragSourceType === 'bank' || dragSourceType === 'arrangement') {
              e.currentTarget.classList.add('drag-over');
            }
          }}
          onDragLeave={(e) => e.currentTarget.classList.remove('drag-over')}
          onDrop={(e) => handleDrop(e, 'arrangement')}
        >
          {arrangement.length > 0 ? (
            <>
              {/* Word gap at the beginning */}
              <div 
                className="word-gap beginning"
                onDragOver={(e) => handleDragOver(e, 'arrangement', 0)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, 'arrangement', 0)}
                onClick={() => handleArrangementGapClick(0)}
              >
                <span className="gap-indicator">+</span>
              </div>
              
              {arrangement.map((word, index) => (
                <React.Fragment key={`arranged-fragment-${index}`}>
                  <div
                    className="arranged-word"
                    draggable={!disabled}
                    onDragStart={() => handleDragStart(word, index, 'arrangement')}
                    onDragOver={(e) => {
                      e.stopPropagation();
                      handleDragOver(e, 'arrangement', index);
                    }}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => {
                      e.stopPropagation();
                      handleDrop(e, 'arrangement', index);
                    }}
                  >
                    <span className="word-text">{word}</span>
                    {!disabled && (
                      <button 
                        className="remove-word-btn"
                        onClick={() => handleRemoveWord(index)}
                        aria-label="Remove word"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  
                  {/* Word gap after each word */}
                  <div 
                    className="word-gap"
                    onDragOver={(e) => handleDragOver(e, 'arrangement', index + 1)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'arrangement', index + 1)}
                    onClick={() => handleArrangementGapClick(index + 1)}
                  >
                    <span className="gap-indicator">+</span>
                  </div>
                </React.Fragment>
              ))}
            </>
          ) : (
            <div className="empty-arrangement">Drag or click words to form your sentence</div>
          )}
        </div>
      </div>
      
      <div 
        className="word-bank"
        onDragOver={(e) => {
          e.preventDefault();
          if (dragSourceType === 'arrangement') {
            e.currentTarget.classList.add('drag-over');
          }
        }}
        onDragLeave={(e) => e.currentTarget.classList.remove('drag-over')}
        onDrop={handleDropToBank}
      >
        <h4 className="word-bank-label">Available Words:</h4>
        <div className="word-bank-items">
          {wordBank.map((word, index) => (
            <div 
              key={`bank-${index}`}
              className="word-bank-item"
              draggable={!disabled}
              onDragStart={() => handleDragStart(word, index, 'bank')}
              onClick={() => handleWordBankItemClick(word, index)}
            >
              {word}
              <span className="tap-hint">Tap to add</span>
            </div>
          ))}
          {wordBank.length === 0 && (
            <div className="empty-bank">All words have been used</div>
          )}
        </div>
      </div>
      
      <button 
        className="submit-btn primary-btn"
        onClick={handleSubmit}
        disabled={arrangement.length !== question.words.length || disabled}
      >
        Check Answer
      </button>
    </div>
  );
};

export default WordArrangementExercise;