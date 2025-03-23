import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { findVocabListById } from '../../data/vocabulary';
import Flashcard from './Flashcard';
import SessionCompleteSummary from './SessionCompleteSummary';
import './FlashcardSession.css';

const FlashcardSession = () => {
  const { listId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { progress, markWordAsKnown, markWordAsLearning, setLastWordList } = useContext(ProgressContext);
  
  // Parse query parameters
  const queryParams = new URLSearchParams(location.search);
  const requestedCount = parseInt(queryParams.get('count') || '10', 10);
  const includeKnown = queryParams.get('includeKnown') === 'true';
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionWords, setSessionWords] = useState([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    knownCount: 0,
    learningCount: 0,
    totalWords: 0
  });
  
  const vocabList = findVocabListById(listId);
  
  // Set up the session on component mount
  // Track whether this is the first render
  const firstRenderRef = React.useRef(true);
  
  useEffect(() => {
    // Only run this effect on the initial render
    if (!firstRenderRef.current) return;
    if (!vocabList) return;
    
    // Mark this component as no longer in first render
    firstRenderRef.current = false;
    
    // Mark this list as the last one practiced
    setLastWordList(vocabList.id);
    
    // Filter available words based on settings
    // Safely handle potential missing vocabularyProgress for existing users
    const knownWords = progress.vocabularyProgress?.knownWords || [];
    let availableWords = [...vocabList.words];
    
    if (!includeKnown) {
      availableWords = availableWords.filter(word => !knownWords.includes(word.id));
    }
    
    // If no words available, use all words
    if (availableWords.length === 0) {
      availableWords = [...vocabList.words];
    }
    
    // Shuffle and limit to requested count
    const shuffled = [...availableWords].sort(() => 0.5 - Math.random());
    const selectedWords = shuffled.slice(0, Math.min(requestedCount, shuffled.length));
    
    setSessionWords(selectedWords);
    setSessionStats(prev => ({ ...prev, totalWords: selectedWords.length }));
  }, [vocabList, includeKnown, requestedCount, listId]); // Removed progress.vocabularyProgress as it causes a re-render loop
  
  // Handle showing the translation
  const handleReveal = () => {
    setIsRevealed(true);
  };
  
  // Handle user response (knew it or still learning)
  const handleResponse = (knew) => {
    const currentWord = sessionWords[currentIndex];
    
    // Update progress based on user response
    if (knew) {
      markWordAsKnown(currentWord.id);
      setSessionStats(prev => ({ 
        ...prev, 
        knownCount: prev.knownCount + 1 
      }));
    } else {
      markWordAsLearning(currentWord.id);
      setSessionStats(prev => ({ 
        ...prev, 
        learningCount: prev.learningCount + 1 
      }));
    }
    
    // First set the card back to unrevealed state
    setIsRevealed(false);
    
    // Wait for the card to flip back before changing the word
    setTimeout(() => {
      // Move to next word or complete session
      if (currentIndex < sessionWords.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setSessionComplete(true);
      }
    }, 300); // This should match half the flip animation duration
  };
  
  // If no vocabulary list is found
  if (!vocabList) {
    return (
      <div className="flashcard-error">
        <h2>Vocabulary List Not Found</h2>
        <p>We couldn't find the vocabulary list you're looking for.</p>
        <button 
          onClick={() => navigate('/vocabulary')}
          className="error-btn"
        >
          Back to Vocabulary
        </button>
      </div>
    );
  }
  
  // If no words were found for the session
  if (sessionWords.length === 0) {
    return (
      <div className="flashcard-error">
        <h2>No Words Available</h2>
        <p>There are no words available for practice with your current settings.</p>
        <button 
          onClick={() => navigate(`/vocabulary/${listId}`)}
          className="error-btn"
        >
          Back to List
        </button>
      </div>
    );
  }
  
  // If session is complete, show summary
  if (sessionComplete) {
    return (
      <SessionCompleteSummary 
        stats={sessionStats}
        listId={listId}
        navigate={navigate}
      />
    );
  }
  
  // Current word to display
  const currentWord = sessionWords[currentIndex];
  
  return (
    <div className="flashcard-session">
      <div className="session-header">
        <h2>{vocabList.title}</h2>
        <div className="session-progress">
          <div className="progress-text">
            {currentIndex + 1} of {sessionWords.length}
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentIndex + 1) / sessionWords.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <Flashcard
        word={currentWord}
        isRevealed={isRevealed}
        onReveal={handleReveal}
        key={currentWord.id} /* This ensures a fresh component for each word */
      />
      
      {isRevealed && (
        <div className="response-buttons">
          <button 
            className="knew-it-btn"
            onClick={() => handleResponse(true)}
          >
            I knew it
          </button>
          <button 
            className="learning-btn"
            onClick={() => handleResponse(false)}
          >
            Still learning
          </button>
        </div>
      )}
      
      <button 
        className="exit-btn"
        onClick={() => navigate(`/vocabulary/${listId}`)}
      >
        Exit Session
      </button>
    </div>
  );
};

export default FlashcardSession;