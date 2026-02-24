import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useVocab } from '../../contexts/VocabContext';
import Flashcard from './Flashcard';
import SessionCompleteSummary from './SessionCompleteSummary';
import LoadingSpinner from '../ui/LoadingSpinner';
import './FlashcardSession.css';

import { fetchGlossaryTerms } from '../../data/glossary'; // Add import

const FlashcardSession = () => {
  const { listId } = useParams();
  const navigate = useNavigate(); // ... rest of hooks

  const [glossaryMap, setGlossaryMap] = useState({}); // New state

  // Fetch glossary map
  useEffect(() => {
    fetchGlossaryTerms().then(terms => {
      const map = {};
      if (terms) {
        terms.forEach(t => map[t.id] = t);
      }
      setGlossaryMap(map);
    });
  }, []);

  const location = useLocation();
  const { progress, markWordAsKnown, markWordAsLearning, setLastWordList } = useContext(ProgressContext);
  const { lists, isLoading, getWordsForList } = useVocab();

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

  // Find the list using context data
  const vocabList = lists.find(l => l.id === listId);

  // Track whether this is the first render
  const initializedRef = useRef(false);

  // Reset initialization when listId changes
  useEffect(() => {
    initializedRef.current = false;
  }, [listId]);

  // Initialize session when data is available
  useEffect(() => {
    if (isLoading || !vocabList || initializedRef.current) return;

    // Mark this list as the last one practiced
    setLastWordList(vocabList.id);

    // Logic to select words for practice
    // 1. Get all words for this list
    const rawListWords = getWordsForList(listId);
    const validatedWords = rawListWords.filter(word => word.validated === true);
    
    // Group words by originalId
    const groups = {};
    validatedWords.forEach(w => {
      const k = w.originalId || w.id;
      if (!groups[k]) groups[k] = [];
      groups[k].push(w);
    });
    
    // Create word group objects
    const allListWords = Object.values(groups).map(group => ({
      ...group[0],
      variants: group,
      id: group[0].originalId || group[0].id
    }));

    // 2. Filter based on known status if needed
    let eligibleWords = allListWords;
    if (!includeKnown && progress.vocabularyProgress) {
      eligibleWords = allListWords.filter(wordGroup => {
        // Check if ALL variants are known
        const allKnown = wordGroup.variants.every(v => 
          progress.vocabularyProgress.knownWords?.includes(v.id)
        );
        return !allKnown;
      });
    }

    // If filtering removed all words (all known) and we're in "unknown only" mode,
    // we might want to suggest reviewing all, or just show empty (handled below).
    // For now, if empty and includeKnown is false, we try to pull from learning/new.

    // 3. Shuffle (Fisher-Yates)
    const shuffled = [...eligibleWords];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // 4. Slice to requested count
    const practiceWords = shuffled.slice(0, requestedCount);

    setSessionWords(practiceWords);
    setSessionStats(prev => ({ ...prev, totalWords: practiceWords.length }));

    initializedRef.current = true;

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, vocabList, listId, includeKnown, requestedCount, getWordsForList, setLastWordList]);

  // Handle showing the translation
  const handleReveal = () => {
    setIsRevealed(true);
  };

  // Handle user response (knew it or still learning)
  const handleResponse = (knew) => {
    const currentWord = sessionWords[currentIndex];

    // Update progress based on user response
    if (knew) {
      currentWord.variants.forEach(v => markWordAsKnown(v.id));
      setSessionStats(prev => ({
        ...prev,
        knownCount: prev.knownCount + 1
      }));
    } else {
      currentWord.variants.forEach(v => markWordAsLearning(v.id));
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

  // Show loading spinner while loading
  if (isLoading) {
    return (
      <div className="flashcard-session loading">
        <LoadingSpinner />
        <p>Loading vocabulary list...</p>
      </div>
    );
  }

  // If no vocabulary list is found (and not loading)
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
        <p>Tip: Try enabling "Include Known Words" if you have mastered this list.</p>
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
        <div className="session-header-content">
          <h3 className="vocab-list-title">{vocabList.title}</h3>
          <div className="session-progress">
            <span className="progress-text">{currentIndex + 1}/{sessionWords.length}</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${((currentIndex + 1) / sessionWords.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flashcard-container">
        {currentWord && (
          <Flashcard
            word={currentWord}
            isRevealed={isRevealed}
            onReveal={handleReveal}
            key={currentWord.id} /* This ensures a fresh component for each word */
            glossaryMap={glossaryMap}
          />
        )}

        <div className="response-buttons-container">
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
        </div>
      </div>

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