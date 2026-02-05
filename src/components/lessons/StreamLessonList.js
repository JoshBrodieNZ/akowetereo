import React, { useState, useContext, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useLessons } from '../../contexts/LessonContext';
import { useStreams } from '../../contexts/StreamContext';
import './StreamLessonList.css';

/**
 * StreamLessonList Component
 * 
 * Displays lessons organized in streams (e.g., by level) with a UI similar
 * to the grammar reference, featuring nested levels of grouping.
 */
const StreamLessonList = () => {
  const { progress, resetLessonProgress, getLessonProgress } = useContext(ProgressContext);
  const { findLessonById, hasTemporaryChanges } = useLessons();
  const { streams } = useStreams();
  const [expandedStreams, setExpandedStreams] = useState({});
  const navigate = useNavigate();
  
  // Helper: Calculate completion percentage
  const calculateStreamCompletion = useCallback((stream, completedLessons) => {
    if (!stream || !stream.lessons || !stream.lessons.length) return 0;
    const completedCount = stream.lessons.filter(id => completedLessons.includes(id)).length;
    return Math.round((completedCount / stream.lessons.length) * 100);
  }, []);

  // Helper: Check if stream is fully completed
  const isStreamCompleted = useCallback((stream, completedLessons) => {
    if (!stream || !stream.lessons || !stream.lessons.length) return false;
    return stream.lessons.every(id => completedLessons.includes(id));
  }, []);

  // Check if all lessons in a stream are unimplemented (coming soon)
  const streamOnlyHasComingSoonLessons = useCallback((stream) => {
    // If there are no lessons, it's not a coming soon stream
    if (!stream.lessons || stream.lessons.length === 0) return false;
    
    // Check if all lessons in the stream don't exist in lessonsData
    return stream.lessons.every(lessonId => !findLessonById(lessonId));
  }, [findLessonById]);
  
  // Initialize expanded state
  useEffect(() => {
    if (!streams.length) return;

    // Initialize expanded state - collapse completed streams and coming-soon-only streams
    // Only set specific keys if not already set (to preserve user interaction if streams reload)
    setExpandedStreams(prev => {
      const next = { ...prev };
      streams.forEach(stream => {
        if (next[stream.id] === undefined) {
             const completed = isStreamCompleted(stream, progress.completedLessons);
             const onlyComingSoon = streamOnlyHasComingSoonLessons(stream);
             next[stream.id] = !(completed || onlyComingSoon);
        }
      });
      return next;
    });
  }, [streams, progress.completedLessons, streamOnlyHasComingSoonLessons, isStreamCompleted]);
  
  // Toggle a stream's expanded state
  const toggleStream = (streamId, event) => {
    if (event) event.stopPropagation();
    
    setExpandedStreams(prev => ({
      ...prev,
      [streamId]: !prev[streamId]
    }));
  };
  
  // Expand all streams
  const expandAllStreams = () => {
    const expandedState = {};
    streams.forEach(stream => {
      expandedState[stream.id] = true;
    });
    setExpandedStreams(expandedState);
  };
  
  // Collapse all streams
  const collapseAllStreams = () => {
    const collapsedState = {};
    streams.forEach(stream => {
      collapsedState[stream.id] = false;
    });
    setExpandedStreams(collapsedState);
  };
  
  // Check if a lesson is available (unlocked)
  const isLessonAvailable = (lessonId, streamIndex, lessonIndex) => {
    // If all lessons are unlocked, everything is available
    if (progress.unlockAllLessons) return true;
    
    // First lesson in first stream is always available
    if (streamIndex === 0 && lessonIndex === 0) return true;
    
    // Check if previous lesson in same stream is completed
    if (lessonIndex > 0) {
      const prevLessonId = streams[streamIndex].lessons[lessonIndex - 1];
      if (progress.completedLessons.includes(prevLessonId)) return true;
    }
    
    // First lesson of a stream is available if the previous stream is completed
    if (lessonIndex === 0 && streamIndex > 0) {
      const prevStream = streams[streamIndex - 1];
      return isStreamCompleted(prevStream, progress.completedLessons);
    }
    
    return false;
  };
  
  // Calculate if a stream has unavailable lessons that haven't been created yet
  const streamHasUnimplementedLessons = (stream) => {
    // Check if any of the lessons in the stream don't exist in lessonsData
    return stream.lessons.some(lessonId => !findLessonById(lessonId));
  };

  // Calculate how many streams are expanded
  const expandedCount = Object.values(expandedStreams).filter(Boolean).length;
  const allExpanded = streams.length > 0 && expandedCount === streams.length;
  
  return (
    <div className="stream-lesson-list">
      <h2>Te Reo Māori Grammar Lessons</h2>
      <p className="lesson-intro">
        Lessons are organized into streams by level. Complete all lessons in a stream to proceed to the wrap-up and unlock the next level.
        {progress.unlockAllLessons && " All lessons are currently unlocked for your convenience."}
      </p>
      
      {hasTemporaryChanges && (
        <div className="temporary-data-notice">
          <p>
            <strong>Note:</strong> You are viewing temporary lesson data that will be lost on page refresh. 
            These changes were made in the debug editor and are not saved to the source files.
          </p>
        </div>
      )}
      
      <div className="stream-controls">
        <button 
          className="toggle-all-btn"
          onClick={allExpanded ? collapseAllStreams : expandAllStreams}
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>
      
      <div className="streams-container">
        {streams.map((stream, streamIndex) => {
          const isExpanded = expandedStreams[stream.id] || false;
          const completion = calculateStreamCompletion(stream, progress.completedLessons);
          const isCompleted = isStreamCompleted(stream, progress.completedLessons);
          
          // Check if this stream is available (previous stream completed or first stream)
          const isStreamAvailable = 
            progress.unlockAllLessons || 
            streamIndex === 0 || 
            (streamIndex > 0 && (
              isStreamCompleted(streams[streamIndex - 1], progress.completedLessons) || 
              progress.completedStreams?.includes(streams[streamIndex - 1].id)
            ));
          
          return (
            <div 
              key={stream.id} 
              className={`stream-section ${isCompleted ? 'completed' : ''} ${!isStreamAvailable ? 'locked' : ''}`}
            >
              <div 
                className="stream-header"
                onClick={() => toggleStream(stream.id)}
              >
                <div className="stream-heading">
                  <div className="stream-title-row">
                    <h3>{stream.title}</h3>
                    {isCompleted && <span className="stream-completed-badge">✓</span>}
                    {!isStreamAvailable && <span className="stream-locked-badge">🔒</span>}
                    {streamHasUnimplementedLessons(stream) && <span className="coming-soon-badge">Coming Soon</span>}
                  </div>
                  <div className="stream-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${completion}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{completion}% Complete</span>
                  </div>
                </div>
                <div className="stream-controls">
                  <button 
                    className="collapse-toggle"
                    onClick={(e) => toggleStream(stream.id, e)}
                    aria-label={isExpanded ? 'Collapse stream' : 'Expand stream'}
                  >
                    {isExpanded ? '−' : '+'}
                  </button>
                </div>
              </div>
              
              {isExpanded && (
                <div className="stream-lessons">
                  <p className="stream-description">{stream.description}</p>
                  
                  <div className="lessons-list">
                    {stream.lessons.map((lessonId, lessonIndex) => {
                      const lesson = findLessonById(lessonId);
                      
                      // If lesson doesn't exist, show a coming soon placeholder
                      if (!lesson) {
                        return (
                          <div 
                            key={`unimplemented-${lessonId}`}
                            className="lesson-item coming-soon-lesson"
                          >
                            <div className="lesson-index">{lessonIndex + 1}</div>
                            <div className="lesson-details">
                              <h4>Coming Soon</h4>
                              <p>This lesson is currently in development and will be available soon.</p>
                            </div>
                            <div className="lesson-status">
                              <span className="coming-soon-badge">Coming Soon</span>
                            </div>
                          </div>
                        );
                      }
                      
                      const isCompleted = progress.completedLessons.includes(lessonId);
                      const isAvailable = isStreamAvailable && isLessonAvailable(lessonId, streamIndex, lessonIndex);
                      
                      return (
                        <div 
                          key={lessonId}
                          className={`lesson-item ${isCompleted ? 'completed' : ''} ${!isAvailable ? 'locked' : ''} ${lesson.validated !== true ? 'unvalidated' : ''}`}
                          onClick={(e) => {
                            // Don't navigate if clicking restart button
                            if (e.target.closest('button') || e.target.closest('a')) {
                              return;
                            }
                            
                            if (isAvailable) {
                              // Navigate using React Router's navigate function
                              navigate(`/lessons/${lessonId}`);
                            }
                          }}
                        >
                          <div className="lesson-index">{lessonIndex + 1}</div>
                          <div className="lesson-details">
                            <h4>{lesson.title}</h4>
                            <p>{lesson.description}</p>
                            
                            <div className="lesson-tags" onClick={(e) => e.stopPropagation()}>
                              {lesson.tags && lesson.tags.map(tag => (
                                <span key={tag} className="tag">{tag}</span>
                              ))}
                            </div>
                            
                            {lesson.validated !== true && <div className="unvalidated-badge">Placeholder</div>}
                          </div>
                          <div className="lesson-status">
                            {isCompleted && <span className="completed-badge">✓</span>}
                            
                            {isAvailable ? (
                              <div className="action-buttons">
                                {progress.lessonProgress?.[lessonId] && progress.lessonProgress[lessonId].currentSlide > 0 && !isCompleted ? (
                                  <>
                                    <Link 
                                      to={`/lessons/${lessonId}`} 
                                      className="lesson-link continue-link"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                      }}
                                    >
                                      Continue
                                    </Link>
                                    <button
                                      className="restart-btn"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (window.confirm('Are you sure you want to restart this lesson from the beginning?')) {
                                          resetLessonProgress(lessonId);
                                          // Optional: Navigate immediately or let user click Start
                                          // navigate(`/lessons/${lessonId}`);
                                        }
                                      }}
                                    >
                                      Restart
                                    </button>
                                  </>
                                ) : (
                                  <Link 
                                    to={`/lessons/${lessonId}`} 
                                    className="lesson-link"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (isCompleted) {
                                        resetLessonProgress(lessonId);
                                      }
                                    }}
                                  >
                                    {isCompleted ? 'Review' : 'Start'}
                                  </Link>
                                )}
                              </div>
                            ) : (
                              <span className="locked-badge">🔒</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    
                    {/* Stream wrap-up link - only show when stream is completed */}
                    {isCompleted && (
                      <div className="stream-wrap-up-link">
                        <Link 
                          to={`/streams/${stream.id}/wrap-up`} 
                          className="wrap-up-button completed-stream"
                        >
                          Review Stream Summary
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StreamLessonList;