import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { lessonsData } from '../../data/lessons'; // Updated import
import './LessonList.css';

const LessonList = () => {
  const { progress } = useContext(ProgressContext);
  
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
      
      <div className="lessons-grid">
        {lessonsData.map((lesson, index) => {
          const isCompleted = progress.completedLessons.includes(lesson.id);
          // Check if lesson should be available based on previous lesson completion
          // or if unlockAllLessons is enabled
          const isAvailable = progress.unlockAllLessons || 
                             index === 0 || 
                             progress.completedLessons.includes(lessonsData[index - 1].id);
          
          return (
            <div 
              key={lesson.id} 
              className={`lesson-card card ${isCompleted ? 'completed' : ''} ${!isAvailable ? 'locked' : ''}`}
            >
              <div className="lesson-number">{index + 1}</div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              
              {isCompleted && <div className="completed-badge">✓</div>}
              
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
  );
};

export default LessonList;