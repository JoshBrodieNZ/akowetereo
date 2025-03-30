import React, { useState, useEffect } from 'react';
import { lessonStreams, findStreamByLessonId } from '../../../data/lessons/streams';
import './LessonSelector.css';

const LessonSelector = ({ lessons, selectedLessonId, onLessonSelect }) => {
  const [organizedLessons, setOrganizedLessons] = useState({
    byStream: {},
    orphaned: []
  });
  
  // Organize lessons by stream on component mount or when lessons change
  useEffect(() => {
    const organized = {
      byStream: {},
      orphaned: []
    };
    
    // Create empty arrays for each stream
    lessonStreams.forEach(stream => {
      organized.byStream[stream.id] = [];
    });
    
    // Sort lessons into their respective streams
    lessons.forEach(lesson => {
      const stream = findStreamByLessonId(lesson.id);
      
      if (stream) {
        // Add lesson to its stream bucket
        organized.byStream[stream.id].push(lesson);
      } else {
        // Add to orphaned lessons
        organized.orphaned.push(lesson);
      }
    });
    
    // For each stream, sort the lessons according to their order in the stream
    Object.keys(organized.byStream).forEach(streamId => {
      const stream = lessonStreams.find(s => s.id === streamId);
      if (stream) {
        organized.byStream[streamId].sort((a, b) => {
          return stream.lessons.indexOf(a.id) - stream.lessons.indexOf(b.id);
        });
      }
    });
    
    setOrganizedLessons(organized);
  }, [lessons]);
  
  // Render a single lesson item
  const renderLessonItem = (lesson) => {
    const isSelected = selectedLessonId === lesson.id;
    return (
      <div 
        key={lesson.id} 
        className={`lesson-item ${isSelected ? 'selected' : ''}`}
        onClick={() => onLessonSelect(lesson.id)}
      >
        <h4 className={isSelected ? 'lesson-title-selected' : ''}>{lesson.title}</h4>
        <p className={isSelected ? 'lesson-text-selected' : ''}>{lesson.content.length} slides</p>
        {lesson.exercise && (
          <span className={`exercise-tag ${isSelected ? 'exercise-tag-selected' : ''}`}>
            Exercise: {lesson.exercise}
          </span>
        )}
      </div>
    );
  };
  
  return (
    <div className="lesson-selector">
      <h3>Select a Lesson</h3>
      
      {/* Render lessons organized by streams */}
      {Object.entries(organizedLessons.byStream).map(([streamId, streamLessons]) => {
        // Skip streams with no lessons
        if (streamLessons.length === 0) return null;
        
        const stream = lessonStreams.find(s => s.id === streamId);
        
        return (
          <div key={streamId} className="stream-section">
            <h4 className="stream-title">
              {stream.title} <span className="level-badge">Level {stream.level}</span>
            </h4>
            <div className="stream-lessons">
              {streamLessons.map((lesson, index) => (
                <div key={lesson.id} className="ordered-lesson-container">
                  <div className="lesson-order">{index + 1}</div>
                  {renderLessonItem(lesson)}
                </div>
              ))}
            </div>
          </div>
        );
      })}
      
      {/* Render orphaned lessons */}
      {organizedLessons.orphaned.length > 0 && (
        <div className="orphaned-section">
          <h4 className="orphaned-title">Lessons Not in Streams</h4>
          <div className="lessons-grid">
            {organizedLessons.orphaned.map(lesson => renderLessonItem(lesson))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonSelector;