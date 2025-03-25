import React from 'react';
import './LessonSelector.css';

const LessonSelector = ({ lessons, selectedLessonId, onLessonSelect }) => {
  return (
    <div className="lesson-selector">
      <h3>Select a Lesson</h3>
      <div className="lessons-grid">
        {lessons.map(lesson => (
          <div 
            key={lesson.id} 
            className={`lesson-item ${selectedLessonId === lesson.id ? 'selected' : ''}`}
            onClick={() => onLessonSelect(lesson.id)}
          >
            <h4>{lesson.title}</h4>
            <p>{lesson.content.length} slides</p>
            {lesson.exercise && (
              <span className="exercise-tag">Exercise: {lesson.exercise}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonSelector;