import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { lessonsData, getAllTags, getAllLevels, getFilteredLessons } from '../../data/lessons';
import './LessonList.css';

const LessonList = () => {
  const { progress } = useContext(ProgressContext);
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [filteredLessons, setFilteredLessons] = useState(lessonsData);
  const [groupByTag, setGroupByTag] = useState(false);
  const [availableTags, setAvailableTags] = useState([]);
  const [availableLevels, setAvailableLevels] = useState([]);
  
  // Load available tags and levels on component mount
  useEffect(() => {
    setAvailableTags(getAllTags());
    setAvailableLevels(getAllLevels());
  }, []);
  
  // Apply filters when tag or level changes
  useEffect(() => {
    setFilteredLessons(getFilteredLessons(selectedTag, selectedLevel));
  }, [selectedTag, selectedLevel]);
  
  // Handle tag selection
  const handleTagChange = (e) => {
    setSelectedTag(e.target.value);
  };
  
  // Handle level selection
  const handleLevelChange = (e) => {
    const level = e.target.value ? parseInt(e.target.value, 10) : null;
    setSelectedLevel(level);
  };
  
  // Toggle grouping by tag
  const toggleGroupByTag = () => {
    setGroupByTag(!groupByTag);
  };
  
  // Reset all filters
  const resetFilters = () => {
    setSelectedTag('');
    setSelectedLevel(null);
    setGroupByTag(false);
  };
  
  // Group lessons by tag if needed
  const getGroupedLessons = () => {
    if (!groupByTag || !selectedTag) {
      return { 'All Lessons': filteredLessons };
    }
    
    // Group lessons by tags
    const grouped = {};
    
    filteredLessons.forEach(lesson => {
      if (!lesson.tags) return;
      
      const tagsToGroup = selectedTag ? [selectedTag] : lesson.tags;
      
      tagsToGroup.forEach(tag => {
        if (!lesson.tags.includes(tag)) return;
        
        if (!grouped[tag]) {
          grouped[tag] = [];
        }
        
        grouped[tag].push(lesson);
      });
    });
    
    return grouped;
  };
  
  const groupedLessons = getGroupedLessons();
  
  return (
    <div className="lesson-list">
      <h2>Te Reo Māori Grammar Lessons</h2>
      <p className="lesson-intro">
        Select a lesson to begin learning. Completed lessons are marked with a checkmark.
        {!progress.unlockAllLessons && 
          " Lessons are unlocked in sequence as you complete them."}
        {progress.unlockAllLessons && 
          " All lessons are currently unlocked."}
      </p>
      
      <div className="lesson-filters">
        <div className="filter-container">
          <label htmlFor="tag-filter">Filter by Topic:</label>
          <select 
            id="tag-filter" 
            value={selectedTag} 
            onChange={handleTagChange}
            className="filter-select"
          >
            <option value="">All Topics</option>
            {availableTags.map(tag => (
              <option key={tag} value={tag}>{tag.charAt(0).toUpperCase() + tag.slice(1)}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-container">
          <label htmlFor="level-filter">Filter by Level:</label>
          <select 
            id="level-filter" 
            value={selectedLevel || ''} 
            onChange={handleLevelChange}
            className="filter-select"
          >
            <option value="">All Levels</option>
            {availableLevels.map(level => (
              <option key={level} value={level}>Level {level}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-actions">
          <button 
            className={`group-toggle ${groupByTag ? 'active' : ''}`}
            onClick={toggleGroupByTag}
          >
            Group by Topic
          </button>
          
          <button 
            className="reset-filters"
            onClick={resetFilters}
            disabled={!selectedTag && !selectedLevel && !groupByTag}
          >
            Reset Filters
          </button>
        </div>
      </div>
      
      {Object.entries(groupedLessons).map(([groupName, lessons]) => (
        <div key={groupName} className="lesson-group">
          {Object.keys(groupedLessons).length > 1 && (
            <h3 className="group-title">{groupName}</h3>
          )}
          
          <div className="lessons-grid">
        {lessons.map((lesson) => {
          // Find the original index of this lesson in lessonsData (for sequence unlocking)
          const index = lessonsData.findIndex(l => l.id === lesson.id);
          const isCompleted = progress.completedLessons.includes(lesson.id);
          // Check if lesson should be available based on previous lesson completion
          // or if unlockAllLessons is enabled
          const isAvailable = progress.unlockAllLessons || 
                             index === 0 || 
                             progress.completedLessons.includes(lessonsData[index - 1]?.id);
          
          return (
            <div 
              key={lesson.id} 
              className={`lesson-card card ${isCompleted ? 'completed' : ''} ${!isAvailable ? 'locked' : ''} ${lesson.validated !== true ? 'unvalidated' : ''}`}
            >
              <div className="lesson-number">{index + 1}</div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              
              <div className="lesson-metadata">
                {lesson.level && <span className="level-badge">Level {lesson.level}</span>}
                {lesson.tags && lesson.tags.map(tag => (
                  <span key={tag} className="tag-badge">{tag}</span>
                ))}
              </div>
              
              {isCompleted && <div className="completed-badge">✓</div>}
              {lesson.validated !== true && <div className="unvalidated-badge">Placeholder</div>}
              
              {isAvailable ? (
                <Link to={`/lessons/${lesson.id}`} className="lesson-link primary-btn">
                  {isCompleted ? 'Review Lesson' : 'Start Lesson'}
                </Link>
              ) : (
                <div className="lesson-lock-info">
                  <button disabled className="lesson-link locked-btn">
                    Locked
                  </button>
                  <small className="lock-message">Complete previous lesson to unlock</small>
                </div>
              )}
              
              {/* Show recommended sequence indicator when all lessons are unlocked */}
              {progress.unlockAllLessons && !isCompleted && index > 0 && 
                !progress.completedLessons.includes(lessonsData[index - 1].id) && (
                <div className="recommended-notice">
                  <small>Recommended: Complete previous lessons first</small>
                </div>
              )}
            </div>
          );
        })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default LessonList;