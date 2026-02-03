import React, { useState, useEffect } from 'react';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './WordArrangementExercise.css';

const WordArrangementExercise = ({ 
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
  const handleDragStart = (e, word, index, sourceType) => {
    if (disabled) return;
    
    // Add a class to the dragged element for visual feedback
    if (e.currentTarget) {
      e.currentTarget.classList.add('being-dragged');
      
      // Set the drag image to be the current target
      // This improves the drag visual on most browsers
      if (e.dataTransfer.setDragImage) {
        e.dataTransfer.setDragImage(e.currentTarget, 10, 10);
      }
    }
    
    setDraggedItem(word);
    setDragSourceIndex(index);
    setDragSourceType(sourceType);
  };
  
  // Debounce timer for drag effects to prevent flickering
  const [debounceTimer, setDebounceTimer] = useState(null);
  
  // Handle drag over to enable dropping
  const handleDragOver = (e, targetType, index) => {
    e.preventDefault();
    
    // Store the target index for the drop handler
    if (index !== undefined) {
      setDropTargetIndex(index);
    }
    
    // Add visual indicator with debouncing to prevent flickering
    if ((targetType === 'arrangement' && dragSourceType === 'bank') || 
        (targetType === 'arrangement' && dragSourceType === 'arrangement')) {
      
      // First, clear existing timer
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      
      // Add drag-over class immediately
      e.currentTarget.classList.add('drag-over');
      
      // Debounce the word shifting effect
      const newTimer = setTimeout(() => {
        // Calculate if we need to shift other words for visual feedback
        if (targetType === 'arrangement' && dragSourceType) {
          // Get all arranged words
          const words = document.querySelectorAll('.arranged-word');
          
          // Clear any previous shifting
          words.forEach(word => {
            word.classList.remove('shift-right', 'shift-left');
          });
          
          // Add shifting class to words to create space for insertion
          if (index !== undefined) {
            words.forEach((word, wordIndex) => {
              // Words after the insertion point move right
              if (wordIndex >= index) {
                word.classList.add('shift-right');
              }
            });
          }
        }
      }, 100); // 100ms debounce
      
      setDebounceTimer(newTimer);
    }
  };
  
  // Handle drag leave for styling
  const handleDragLeave = (e) => {
    // Only remove the drag-over class from the current element
    e.currentTarget.classList.remove('drag-over');
    
    // We'll handle the shift classes separately to avoid flickering
    // when moving between adjacent elements
    const removeShiftTimeout = setTimeout(() => {
      // Check if we're currently over any drop target
      const anyElementHasDragOver = document.querySelector('.drag-over');
      
      if (!anyElementHasDragOver) {
        // If not hovering over any drop target, remove all shifts
        const words = document.querySelectorAll('.arranged-word');
        words.forEach(word => {
          word.classList.remove('shift-right', 'shift-left');
        });
      }
    }, 150); // Slightly longer delay
    
    // Clean up previous timer if it exists
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      setDebounceTimer(null);
    }
    
    // Set new timer
    setDebounceTimer(removeShiftTimeout);
  };
  
  // Store target index for drops
  const [dropTargetIndex, setDropTargetIndex] = useState(null);
  
  // Handle dropping a word
  const handleDrop = (e, targetType, targetIndex) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    // Remove all UI indicators
    document.querySelectorAll('.drag-over').forEach(el => {
      el.classList.remove('drag-over');
    });
    
    document.querySelectorAll('.shift-right, .shift-left, .being-dragged').forEach(el => {
      el.classList.remove('shift-right', 'shift-left', 'being-dragged');
    });
    
    // If no targetIndex was provided explicitly, use the stored one from dragOver
    if (targetIndex === undefined && dropTargetIndex !== null) {
      targetIndex = dropTargetIndex;
      console.log('Using stored targetIndex:', targetIndex);
    } else if (targetIndex === undefined) {
      // Default to end of arrangement if no stored index
      targetIndex = arrangement.length;
      console.log('Using arrangement length as targetIndex:', targetIndex);
    }
    
    console.log('Drop handler called with:', { targetType, targetIndex, draggedItem });
    
    if (disabled || !draggedItem) return;
    
    // Reset the stored index after using it
    setDropTargetIndex(null);
    
    // If dropping from word bank to arrangement
    if (dragSourceType === 'bank' && targetType === 'arrangement') {
      // Add to arrangement
      const newArrangement = [...arrangement];
      
      // Log what's happening for debugging
      console.log('Adding from bank at index:', targetIndex);
      
      // Place the word at the specified target index
      newArrangement.splice(targetIndex, 0, draggedItem);
      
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
      <div className="question-text">
        <MarkdownWithGlossary text={question.questionText} />
      </div>
      
      {question.targetLanguage && (
        <div className="target-language">
          <span className="target-label">Translate to: </span>
          <span className="target-value">{question.targetLanguage}</span>
        </div>
      )}
      
      {question.sourceText && (
        <div className="source-text">
          <MarkdownWithGlossary text={question.sourceText} />
        </div>
      )}
      
      <div className="arrangement-container">
        <h4 className="arrangement-label">Arrange the words in the correct order:</h4>
        
        <div 
          className="sentence-arrangement"
          onDragOver={(e) => {
            e.preventDefault();
            // When dragging over the main container, set the target index to the end
            if (dragSourceType === 'bank' || dragSourceType === 'arrangement') {
              setDropTargetIndex(arrangement.length);
            }
          }}
          onDragLeave={(e) => e.currentTarget.classList.remove('drag-over')}
          onDrop={(e) => {
            // When dropping on the general container, use the stored target index
            // This helps ensure we're using the correct position
            handleDrop(e, 'arrangement', dropTargetIndex);
          }}
        >
          {arrangement.length > 0 ? (
            <>
              {/* Word gap at the beginning */}
              <div 
                className="word-gap beginning"
                onDragOver={(e) => handleDragOver(e, 'arrangement', 0)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => {
                  e.stopPropagation();
                  handleDrop(e, 'arrangement', 0);
                }}
                onClick={() => handleArrangementGapClick(0)}
              >
                <span className="gap-indicator">+</span>
              </div>
              
              {arrangement.map((word, index) => (
                <React.Fragment key={`arranged-fragment-${index}`}>
                  <div
                    className="arranged-word"
                    draggable={!disabled}
                    onDragStart={(e) => handleDragStart(e, word, index, 'arrangement')}
                    onDragOver={(e) => {
                      e.stopPropagation();
                      handleDragOver(e, 'arrangement', index);
                    }}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => {
                      e.stopPropagation(); // Important to stop event bubbling
                      handleDrop(e, 'arrangement', index);
                    }}
                  >
                    <span className="word-text"><MarkdownWithGlossary text={word} /></span>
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
                    onDrop={(e) => {
                  e.stopPropagation();
                  handleDrop(e, 'arrangement', index + 1);
                }}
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
              onDragStart={(e) => handleDragStart(e, word, index, 'bank')}
              onClick={() => handleWordBankItemClick(word, index)}
            >
              <MarkdownWithGlossary text={word} />
              <span className="tap-hint">Tap to add</span>
            </div>
          ))}
          {wordBank.length === 0 && (
            <div className="empty-bank">All words have been used</div>
          )}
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
          disabled={!showFeedback && (arrangement.length !== question.words.length || disabled)}
        >
          {showFeedback 
            ? (isLastQuestion ? 'Finish Exercise' : 'Next Question') 
            : 'Check Answer'}
        </button>
      </div>
    </div>
  );
};

export default WordArrangementExercise;