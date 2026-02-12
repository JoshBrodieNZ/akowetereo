import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
// import { getVocabListStats } from '../../data/vocabulary'; // Deprecated
import { useVocab } from '../../contexts/VocabContext';
import './VocabularyDashboard.css';

const VocabularyDashboard = () => {
  const { progress } = useContext(ProgressContext);
  const { lists, hasTemporaryChanges } = useVocab();
  // Safely handle potential missing vocabularyProgress for existing users
  const vocabularyProgress = progress?.vocabularyProgress || {};
  const lastWordList = vocabularyProgress?.lastWordList || null;
  
  return (
    <div className="vocabulary-dashboard">
      <h2 className="page-title">Vocabulary Practice</h2>
      
      <div className="intro-section">
        <p className="intro-text">
          Expand your te reo Māori vocabulary with these flashcard sets. 
          Practice regularly to build your knowledge and reinforce your learning.
        </p>
        
        {hasTemporaryChanges && (
          <div className="temporary-data-notice">
            <p>
              <strong>Note:</strong> You are viewing temporary vocabulary data that will be lost on page refresh. 
              These changes were made in the debug editor and are not saved to the source files.
            </p>
          </div>
        )}
      </div>
      
      <div className="vocab-lists-grid">
        {lists.map(list => {
          // Calculate stats locally
          const totalWords = list.wordIds?.length || 0;
          const knownWords = vocabularyProgress.knownWords || [];
          const knownCount = list.wordIds?.filter(id => knownWords.includes(id)).length || 0;
          const masteryPercentage = totalWords > 0 ? Math.round((knownCount / totalWords) * 100) : 0;
          
          const stats = {
            totalWords,
            knownCount,
            masteryPercentage
          };
          
          return (
            <Link 
              to={`/vocabulary/${list.id}`} 
              className={`vocab-list-card ${lastWordList === list.id ? 'last-practiced' : ''}`} 
              key={list.id}
            >
              <div className="vocab-list-header">
                <h3 className="vocab-list-title">{list.title}</h3>
                <span className="vocab-list-category">{list.category}</span>
              </div>
              
              <p className="vocab-list-description">{list.description}</p>
              
              <div className="vocab-list-stats">
                <span className="word-count">{list.wordIds?.length || 0} words</span>
                
                {stats && stats.knownCount > 0 && (
                  <div className="mastery-badge">
                    <span className="mastery-label">Mastery:</span>
                    <span className="mastery-percentage">{stats.masteryPercentage}%</span>
                    <div className="mastery-bar">
                      <div 
                        className="mastery-progress" 
                        style={{ width: `${stats.masteryPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              
              {lastWordList === list.id && (
                <div className="last-practiced-badge">
                  Last Practiced
                </div>
              )}
            </Link>
          );
        })}
        <Link to="/vocabulary/custom/new" className="vocab-list-card create-custom-card">
          <div className="create-custom-content">
            <div className="plus-icon">+</div>
            <h3>Create Custom List</h3>
            <p>Build your own vocabulary list from the dictionary</p>
          </div>
        </Link>
      </div>
      
      <div className="vocabulary-tips">
        <h3>Learning Tips</h3>
        <ul>
          <li>Practice a little each day rather than a lot at once</li>
          <li>Say words aloud to improve pronunciation and retention</li>
          <li>Try to use new words in sentences</li>
          <li>Focus on one category at a time for better context</li>
        </ul>
      </div>
    </div>
  );
};

export default VocabularyDashboard;