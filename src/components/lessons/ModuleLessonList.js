import React, { useState, useContext, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useLessons } from '../../contexts/LessonContext';
import { useModules } from '../../contexts/ModuleContext';
import { useStreams } from '../../contexts/StreamContext';
import './ModuleLessonList.css';

/**
 * ModuleLessonList Component
 * 
 * Displays lessons organized in modules with a UI similar
 * to the grammar reference.
 */
const ModuleLessonList = () => {
  const { progress, resetLessonProgress } = useContext(ProgressContext);
  const { findLessonById, hasTemporaryChanges } = useLessons();
  const { modules } = useModules();
  const { streams, activeStream, selectStream } = useStreams();
  const [expandedModules, setExpandedModules] = useState({});
  const navigate = useNavigate();
  
  // Filter modules based on the active stream
  const activeStreamModules = useMemo(() => {
    return activeStream 
      ? activeStream.modules.map(modId => modules.find(m => m.id === modId)).filter(Boolean)
      : [];
  }, [activeStream, modules]);

  // Helper: Calculate completion percentage
  const calculateModuleCompletion = useCallback((module, completedLessons) => {
    if (!module || !module.lessons || !module.lessons.length) return 0;
    const completedCount = module.lessons.filter(id => completedLessons.includes(id)).length;
    return Math.round((completedCount / module.lessons.length) * 100);
  }, []);

  // Helper: Check if module is fully completed
  const isModuleCompleted = useCallback((module, completedLessons) => {
    if (!module || !module.lessons || !module.lessons.length) return false;
    return module.lessons.every(id => completedLessons.includes(id));
  }, []);

  // Check if all lessons in a module are unimplemented (coming soon)
  const moduleOnlyHasComingSoonLessons = useCallback((module) => {
    // If there are no lessons, it's not a coming soon module
    if (!module.lessons || module.lessons.length === 0) return false;
    
    // Check if all lessons in the module don't exist in lessonsData
    return module.lessons.every(lessonId => !findLessonById(lessonId));
  }, [findLessonById]);
  
  // Initialize expanded state
  useEffect(() => {
    if (!activeStreamModules.length) return;

    // Initialize expanded state - collapse completed modules and coming-soon-only modules
    setExpandedModules(prev => {
      const next = { ...prev };
      activeStreamModules.forEach(module => {
        if (next[module.id] === undefined) {
             const completed = isModuleCompleted(module, progress.completedLessons);
             const onlyComingSoon = moduleOnlyHasComingSoonLessons(module);
             next[module.id] = !(completed || onlyComingSoon);
        }
      });
      return next;
    });
  }, [activeStreamModules, progress.completedLessons, moduleOnlyHasComingSoonLessons, isModuleCompleted]);
  
  // Toggle a module's expanded state
  const toggleModule = (moduleId, event) => {
    if (event) event.stopPropagation();
    
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };
  
  // Expand all modules
  const expandAllModules = () => {
    const expandedState = {};
    activeStreamModules.forEach(module => {
      expandedState[module.id] = true;
    });
    setExpandedModules(expandedState);
  };
  
  // Collapse all modules
  const collapseAllModules = () => {
    const collapsedState = {};
    activeStreamModules.forEach(module => {
      collapsedState[module.id] = false;
    });
    setExpandedModules(collapsedState);
  };
  
  // Check if a lesson is available (unlocked)
  const isLessonAvailable = (lessonId, moduleIndex, lessonIndex) => {
    // If all lessons are unlocked, everything is available
    if (progress.unlockAllLessons) return true;
    
    // First lesson in first module is always available
    if (moduleIndex === 0 && lessonIndex === 0) return true;
    
    // Check if previous lesson in same module is completed
    if (lessonIndex > 0) {
      const prevLessonId = activeStreamModules[moduleIndex].lessons[lessonIndex - 1];
      if (progress.completedLessons.includes(prevLessonId)) return true;
    }
    
    // First lesson of a module is available if the previous module is completed
    if (lessonIndex === 0 && moduleIndex > 0) {
      const prevModule = activeStreamModules[moduleIndex - 1];
      return isModuleCompleted(prevModule, progress.completedLessons);
    }
    
    return false;
  };
  
  // Calculate if a module has unavailable lessons that haven't been created yet
  const moduleHasUnimplementedLessons = (module) => {
    // Check if any of the lessons in the module don't exist in lessonsData
    return module.lessons.some(lessonId => !findLessonById(lessonId));
  };

  // Calculate how many modules are expanded
  const expandedCount = Object.values(expandedModules).filter(Boolean).length;
  const allExpanded = activeStreamModules.length > 0 && expandedCount === activeStreamModules.length;
  
  return (
    <div className="module-lesson-list">
      <div className="stream-tabs">
        {streams.map(stream => (
          <button 
            key={stream.id}
            className={`stream-tab ${activeStream?.id === stream.id ? 'active' : ''}`}
            onClick={() => selectStream(stream.id)}
          >
            {stream.title}
          </button>
        ))}
      </div>

      <div className="page-header">
        <h2>{activeStream?.title || 'Grammar Lessons'}</h2>
      </div>

      <p className="lesson-intro">
        {activeStream?.description}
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
      
      <div className="module-controls">
        <button 
          className="toggle-all-btn"
          onClick={allExpanded ? collapseAllModules : expandAllModules}
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>
      
      <div className="modules-container">
        {activeStreamModules.map((module, moduleIndex) => {
          const isExpanded = expandedModules[module.id] || false;
          const completion = calculateModuleCompletion(module, progress.completedLessons);
          const isCompleted = isModuleCompleted(module, progress.completedLessons);
          
          // Check if this module is available (previous module completed or first module)
          const isModuleAvailable = 
            progress.unlockAllLessons || 
            moduleIndex === 0 || 
            (moduleIndex > 0 && (
              isModuleCompleted(activeStreamModules[moduleIndex - 1], progress.completedLessons) || 
              progress.completedModules?.includes(activeStreamModules[moduleIndex - 1].id) ||
              progress.completedStreams?.includes(activeStreamModules[moduleIndex - 1].id) // Backwards compatibility
            ));
          
          return (
            <div 
              key={module.id} 
              className={`module-section ${isCompleted ? 'completed' : ''} ${!isModuleAvailable ? 'locked' : ''}`}
            >
              <div 
                className="module-header"
                onClick={() => toggleModule(module.id)}
              >
                <div className="module-heading">
                  <div className="module-title-row">
                    <h3>{module.title}</h3>
                    {isCompleted && <span className="module-completed-badge">✓</span>}
                    {!isModuleAvailable && <span className="module-locked-badge">🔒</span>}
                    {moduleHasUnimplementedLessons(module) && <span className="coming-soon-badge">Coming Soon</span>}
                  </div>
                  <div className="module-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${completion}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{completion}% Complete</span>
                  </div>
                </div>
                <div className="module-controls">
                  <button 
                    className="collapse-toggle"
                    onClick={(e) => toggleModule(module.id, e)}
                    aria-label={isExpanded ? 'Collapse module' : 'Expand module'}
                  >
                    {isExpanded ? '−' : '+'}
                  </button>
                </div>
              </div>
              
              {isExpanded && (
                <div className="module-lessons">
                  <p className="module-description">{module.description}</p>
                  
                  <div className="lessons-list">
                    {module.lessons.map((lessonId, lessonIndex) => {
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
                      const isAvailable = isModuleAvailable && isLessonAvailable(lessonId, moduleIndex, lessonIndex);
                      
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
                    
                    {/* Module wrap-up link - only show when module is completed */}
                    {isCompleted && (
                      <div className="module-wrap-up-link">
                        <Link 
                          to={`/modules/${module.id}/wrap-up`} 
                          className="wrap-up-button completed-module"
                        >
                          Review Module Summary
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

export default ModuleLessonList;