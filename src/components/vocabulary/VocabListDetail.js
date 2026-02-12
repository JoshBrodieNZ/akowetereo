import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
// import { getVocabListStats } from '../../data/vocabulary'; // Deprecated
import { ProgressContext } from '../../contexts/ProgressContext';
import { useVocab } from '../../contexts/VocabContext';
import { fetchGlossaryTerms } from '../../data/glossary';
import useGlossary from '../../hooks/useGlossary';
import './VocabListDetail.css';

const WordCardGroup = ({ words, viewMode, knownWords, learningWords, glossaryMap }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prevGroupIdRef = useRef(null);
  const { openGlossary } = useGlossary();
  
  // Only reset index when we switch to a completely different word group
  const currentGroupId = words[0]?.id;
  useEffect(() => {
    if (prevGroupIdRef.current !== currentGroupId) {
      setActiveIndex(0);
      prevGroupIdRef.current = currentGroupId;
    }
  }, [currentGroupId]);

  if (!words || words.length === 0) return null;

  const activeWord = words[activeIndex] || words[0];
  const isKnown = knownWords.includes(activeWord.id);
  const isLearning = learningWords.includes(activeWord.id);
  const hasMultiple = words.length > 1;

  // Helper to get display label
  const getTypeLabel = (type) => {
    if (!type || !glossaryMap) return type;
    
    let entry = glossaryMap[type];
    if (!entry && type.startsWith('w-')) {
        entry = glossaryMap[type.substring(2)];
    }
    
    if (!entry) return type;
    return entry.label || entry.term || type;
  };

  return (
    <div className={`word-card ${isKnown ? 'known' : ''} ${isLearning ? 'learning' : ''} ${hasMultiple ? 'multi-entry' : ''}`}>
      {hasMultiple && (
        <div className="word-card-tabs">
          {words.map((word, index) => (
            hasMultiple ? (
              <button
                key={word.id}
                className={`tab-btn ${index === activeIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveIndex(index);
                }}
                title={getTypeLabel(word.type) || `Definition ${index + 1}`}
              >
                {getTypeLabel(word.type) || index + 1}
              </button>
            ) : (
              <span key={word.id} className="tab-label">
                {getTypeLabel(word.type)}
              </span>
            )
          ))}
        </div>
      )}
      
      <div className="word-content">
        <div className="word-header-row">
          <h4 className="word-maori">
            {activeWord.maori}
          </h4>
          {activeWord.type && (
            <div 
              className="word-type-badge clickable"
              onClick={() => {
                const glossaryId = activeWord.type.startsWith('w-') 
                  ? activeWord.type.substring(2) 
                  : activeWord.type;
                openGlossary(glossaryId);
              }}
              title={`View ${getTypeLabel(activeWord.type)} in glossary`}
            >
              {getTypeLabel(activeWord.type)}
            </div>
          )}
        </div>
        <div className="word-english"><MarkdownWithGlossary text={activeWord.english} /></div>

        {viewMode === 'list' && activeWord.example && (
          <div className="word-example">
            <div className="example-text"><MarkdownWithGlossary text={`"${activeWord.example}"`} /></div>
            <div className="example-translation"><MarkdownWithGlossary text={`"${activeWord.exampleTranslation}"`} /></div>
            {activeWord.note && activeWord.note.trim() && (
              <div className="word-notes"><MarkdownWithGlossary text={activeWord.note} /></div>
            )}
          </div>
        )}

        {isKnown && <span className="status-badge known">Known</span>}
        {isLearning && <span className="status-badge learning">Learning</span>}
      </div>
    </div>
  );
};

const VocabListDetail = () => {
  const { listId } = useParams();
  const navigate = useNavigate();
  const { progress, setLastWordList } = useContext(ProgressContext);
  const { lists, words, hasTemporaryChanges, deleteList } = useVocab();

  const [glossaryMap, setGlossaryMap] = useState({});

  useEffect(() => {
    fetchGlossaryTerms().then(terms => {
      const map = {};
      if (terms) {
        terms.forEach(t => map[t.id] = t);
      }
      setGlossaryMap(map);
    });
  }, []);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this custom list? This cannot be undone.')) {
      deleteList(listId);
      navigate('/vocabulary');
    }
  };

  // Safely handle potential missing vocabularyProgress for existing users
  const vocabularyProgress = progress?.vocabularyProgress || {};
  const knownWords = vocabularyProgress?.knownWords || [];
  const learningWords = vocabularyProgress?.learningWords || [];

  const [wordCount, setWordCount] = useState(10);
  const [includeKnown, setIncludeKnown] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchTerm, setSearchTerm] = useState('');

  // Use the context's list rather than imported function
  const vocabList = lists.find(list => list.id === listId);

  // Set this list as the last worked on list when viewing
  useEffect(() => {
    if (listId) {
      setLastWordList(listId);
    }
  }, [listId]);


  // Get all words for this list - Memoized to prevent render loops
  const rawListWords = React.useMemo(() => {
    if (!vocabList || !vocabList.wordIds) return [];
    const result = [];
    vocabList.wordIds.forEach(targetId => {
        const matches = words.filter(w => w.originalId === targetId || w.id === targetId);
        matches.forEach(m => {
            if (!result.some(r => r.id === m.id)) result.push(m);
        });
    });
    return result;
  }, [vocabList, words]);

  // Filter out unvalidated words (unless in debug mode - but user said hidden from main interface)
  const listWords = React.useMemo(() => rawListWords.filter(word => word.validated === true), [rawListWords]);

  // Calculate stats
  const totalWords = listWords.length;
  const listKnownCount = listWords.filter(word => knownWords.includes(word.id)).length;
  const listLearningCount = listWords.filter(word => learningWords.includes(word.id)).length;
  const masteryPercentage = totalWords > 0 
    ? Math.round((listKnownCount / totalWords) * 100) 
    : 0;
  
  const stats = {
    totalWords,
    knownCount: listKnownCount,
    learningCount: listLearningCount,
    masteryPercentage
  };

  // Get filtered words based on known status
  const filteredWords = React.useMemo(() => includeKnown
    ? listWords
    : listWords.filter(word => !knownWords.includes(word.id)), [includeKnown, listWords, knownWords]);

  // Search functionality
  
  const filteredListWords = React.useMemo(() => listWords.filter(word => {
    if (!searchTerm) return true;
    const lowerTerm = searchTerm.toLowerCase();
    return (
      word.maori.toLowerCase().includes(lowerTerm) ||
      word.english.toLowerCase().includes(lowerTerm)
    );
  }), [listWords, searchTerm]);

  // Start practice session with selected settings
  const startPractice = () => {
    // Set this as the last practiced list
    setLastWordList(vocabList.id);

    // Navigate to the practice session with query parameters
    navigate(`/vocabulary/${vocabList.id}/practice?count=${wordCount}&includeKnown=${includeKnown}`);
  };

  // Check if practice is possible
  const canPractice = filteredWords.length > 0;

  // Group words logic to combine multiple entries for the same word
  const groupedWords = React.useMemo(() => {
    const groups = {};
    filteredListWords.forEach(word => {
        const key = word.originalId || word.id;
        if (!groups[key]) groups[key] = [];
        groups[key].push(word);
    });
    return Object.values(groups);
  }, [filteredListWords]);

  if (!vocabList) {
    return (
      <div className="vocab-list-not-found">
        <h2>Vocabulary List Not Found</h2>
        <p>The vocabulary list you're looking for doesn't exist.</p>
        <Link to="/vocabulary" className="primary-btn">
          Back to Vocabulary
        </Link>
      </div>
    );
  }

  return (
    <div className="vocab-list-detail">
      <div className="list-header">
        <div className="header-top-row">
          <Link to="/vocabulary" className="back-link">
            ← Back to Vocabulary
          </Link>
          
          {vocabList.isCustom && (
            <div className="custom-list-actions">
              <Link to={`/vocabulary/custom/edit/${listId}`} className="action-btn-small edit-btn">
                Edit List
              </Link>
              <button onClick={handleDelete} className="action-btn-small delete-btn">
                Delete
              </button>
            </div>
          )}
        </div>
        
        <h2 className="list-title">{vocabList.title}</h2>
        <p className="list-description">{vocabList.description}</p>
      </div>

      {hasTemporaryChanges && (
        <div className="temporary-data-notice">
          <p>
            <strong>Note:</strong> You are viewing temporary vocabulary data that will be lost on page refresh.
            These changes were made in the debug editor and are not saved to the source files.
          </p>
        </div>
      )}

      <div className="stats-practice-container">
        {stats && (
          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-label">Total Words</span>
              <span className="stat-value">{stats.totalWords}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Known</span>
              <span className="stat-value">{stats.knownCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Learning</span>
              <span className="stat-value">{stats.learningCount}</span>
            </div>
            <div className="stat-item wide">
              <span className="stat-label">Mastery</span>
              <div className="mastery-indicator">
                <div className="mastery-bar">
                  <div
                    className="mastery-fill"
                    style={{ width: `${stats.masteryPercentage}%` }}
                  ></div>
                </div>
                <span className="mastery-percent">{stats.masteryPercentage}%</span>
              </div>
            </div>
          </div>
        )}

        <div className="practice-controls">
          <h3>Practice Settings</h3>
          <div className="control-group">
            <label htmlFor="wordCount">Words per session:</label>
            <select
              id="wordCount"
              value={wordCount}
              onChange={(e) => setWordCount(Number(e.target.value))}
            >
              <option value="5">5 words</option>
              <option value="10">10 words</option>
              <option value="20">20 words</option>
              <option value="50">50 words</option>
              <option value="100">100 words</option>
            </select>
          </div>

          <div className="control-group checkbox">
            <input
              type="checkbox"
              id="includeKnown"
              checked={includeKnown}
              onChange={(e) => setIncludeKnown(e.target.checked)}
            />
            <label htmlFor="includeKnown">Include words you already know</label>
          </div>

          <button
            className="start-btn"
            onClick={startPractice}
            disabled={!canPractice}
          >
            Start Practice
          </button>

          {!canPractice && (
            <p className="no-words-message">
              No words available to practice. Try including known words.
            </p>
          )}
        </div>
      </div>

      <div className="words-browser">
        <div className="browser-header">
          <h3>Browse Words</h3>
          <div className="browser-controls">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search words..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="view-toggle">
              <button
                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                Grid
              </button>
              <button
                className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                List
              </button>
            </div>
          </div>
        </div>

        <div className={`words-container ${viewMode}`}>
          {groupedWords.length > 0 ? (
            groupedWords.map(group => (
              <WordCardGroup 
                key={group[0].id} 
                words={group} 
                viewMode={viewMode}
                knownWords={knownWords}
                learningWords={learningWords}
                glossaryMap={glossaryMap}
              />
            ))
          ) : (
            <div className="no-words-found">
              <p>No words match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VocabListDetail;