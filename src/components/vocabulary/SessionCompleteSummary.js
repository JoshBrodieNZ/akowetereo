import React from 'react';
import './SessionCompleteSummary.css';

const SessionCompleteSummary = ({ stats, listId, navigate }) => {
  const { knownCount, learningCount, totalWords } = stats;
  
  const handlePracticeAgain = () => {
    // Navigate to the same list to set up a new practice session
    navigate(`/vocabulary/${listId}`);
  };
  
  const handleBackToLists = () => {
    // Navigate back to vocabulary dashboard
    navigate('/vocabulary');
  };
  
  // Calculate percentages
  const knownPercent = Math.round((knownCount / totalWords) * 100) || 0;
  const learningPercent = Math.round((learningCount / totalWords) * 100) || 0;
  
  let feedbackMessage = '';
  if (knownPercent >= 90) {
    feedbackMessage = 'Excellent! You\'re really mastering these words. Ka pai!';
  } else if (knownPercent >= 70) {
    feedbackMessage = 'Great work! Keep practicing to master the remaining words.';
  } else if (knownPercent >= 50) {
    feedbackMessage = 'Good progress! Regular practice will help you improve.';
  } else {
    feedbackMessage = 'Keep practicing! Learning vocabulary takes time and repetition.';
  }
  
  return (
    <div className="session-summary">
      <h2>Practice Complete!</h2>
      
      <div className="results-container">
        <div className="results-chart">
          <div className="chart-container">
            <div 
              className="chart-known" 
              style={{ height: `${knownPercent}%` }}
            >
              {knownPercent > 10 && `${knownPercent}%`}
            </div>
            <div 
              className="chart-learning" 
              style={{ height: `${learningPercent}%` }}
            >
              {learningPercent > 10 && `${learningPercent}%`}
            </div>
          </div>
          <div className="chart-labels">
            <div className="chart-label known">
              <span className="color-indicator"></span>
              <span>Known</span>
            </div>
            <div className="chart-label learning">
              <span className="color-indicator"></span>
              <span>Learning</span>
            </div>
          </div>
        </div>
        
        <div className="results-numbers">
          <div className="result-item">
            <div className="result-value">{totalWords}</div>
            <div className="result-label">Total Words</div>
          </div>
          <div className="result-item known">
            <div className="result-value">{knownCount}</div>
            <div className="result-label">Words You Know</div>
          </div>
          <div className="result-item learning">
            <div className="result-value">{learningCount}</div>
            <div className="result-label">Words Still Learning</div>
          </div>
        </div>
      </div>
      
      <div className="feedback-message">
        <p>{feedbackMessage}</p>
      </div>
      
      <div className="summary-actions">
        <button 
          className="practice-again-btn"
          onClick={handlePracticeAgain}
        >
          Practice Again
        </button>
        <button 
          className="back-btn"
          onClick={handleBackToLists}
        >
          Back to Vocabulary
        </button>
      </div>
    </div>
  );
};

export default SessionCompleteSummary;