import React, { useContext, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useModules } from '../../contexts/ModuleContext';
import { useLessons } from '../../contexts/LessonContext';
import { useStreams } from '../../contexts/StreamContext';
import './ModuleWrapUp.css';

/**
 * ModuleWrapUp component
 * 
 * This component displays a summary and wrap-up page for a lesson module.
 * It shows key points learned, completion status, and navigation options.
 */
const ModuleWrapUp = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { progress, completeModule } = useContext(ProgressContext);
  const { modules, findModuleById } = useModules();
  const { findLessonById } = useLessons();
  const { activeStream } = useStreams();
  
  // Find the current module
  const module = findModuleById(moduleId);
  
  // Find the next module if available (within active stream)
  let nextModule = null;
  if (activeStream && activeStream.modules) {
    const currentIndex = activeStream.modules.indexOf(moduleId);
    if (currentIndex !== -1 && currentIndex < activeStream.modules.length - 1) {
      const nextModuleId = activeStream.modules[currentIndex + 1];
      nextModule = findModuleById(nextModuleId);
    }
  }
  
  // Get first lesson of next module
  const firstLessonOfNextModule = nextModule && nextModule.lessons.length > 0
    ? findLessonById(nextModule.lessons[0]) 
    : null;
    
  // Mark the module as complete if all lessons are completed
  useEffect(() => {
    if (module && module.lessons.length > 0) {
      const allLessonsCompleted = module.lessons.every(lessonId => 
        progress.completedLessons.includes(lessonId)
      );
      
      if (allLessonsCompleted) {
        console.log(`Marking module ${module.id} as completed - all lessons are done`);
        completeModule(module.id);
      }
    }
  }, [module, progress.completedLessons, completeModule]);
  
  if (!module || !module.wrapUpContent) {
    return (
      <div className="stream-wrap-up-error">
        <h2>Module Not Found</h2>
        <p>The lesson module you're looking for doesn't exist or is missing wrap-up content.</p>
        <Link to="/lessons" className="primary-btn">Back to Lessons</Link>
      </div>
    );
  }
  
  const { title, summary, keyPoints, nextSteps } = module.wrapUpContent;
  
  // Calculate module completion
  const lessonCount = module.lessons.length;
  const completedCount = module.lessons.filter(id => progress.completedLessons.includes(id)).length;
  const completionPercentage = Math.round((completedCount / lessonCount) * 100);
  const isModuleCompleted = completedCount === lessonCount;
  
  // Handle navigation to next module
  const handleContinueToNextModule = () => {
    if (firstLessonOfNextModule) {
      navigate(`/lessons/${firstLessonOfNextModule.id}`);
    } else if (nextModule) {
      navigate(`/modules/${nextModule.id}/wrap-up`);
    }
  };
  
  return (
    <div className="module-wrap-up">
      <div className="page-header wrap-up-header">
        <Link to="/lessons" className="back-link">← Back to Lessons</Link>
        <h2>{title}</h2>
      </div>
      
      <div className="wrap-up-card card">
        {/* Module completion status */}
        <div className="module-completion-status">
          <div className="completion-indicator">
            <div className="completion-circle">
              <div className="completion-value">{completionPercentage}%</div>
              <svg viewBox="0 0 36 36" className="completion-chart">
                <path 
                  className="completion-bg"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path 
                  className="completion-fill"
                  strokeDasharray={`${completionPercentage}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
            </div>
          </div>
          <div className="completion-details">
            <h3>Module Progress</h3>
            <p className="completion-stats">
              <strong>{completedCount}</strong> of <strong>{lessonCount}</strong> lessons completed
            </p>
            {!isModuleCompleted && (
              <Link to="/lessons" className="remaining-lessons-link">
                View remaining lessons
              </Link>
            )}
          </div>
        </div>
        
        {/* Module summary */}
        <div className="module-summary">
          <h3>Summary</h3>
          <p>{summary}</p>
        </div>
        
        {/* Key points */}
        <div className="key-points">
          <h3>Key Points You've Learned</h3>
          <ul>
            {keyPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
        
        {/* Next steps */}
        <div className="next-steps">
          <h3>Next Steps</h3>
          <p>{nextSteps}</p>
        </div>
        
        {/* Navigation options */}
        <div className="wrap-up-navigation">
          {nextModule && firstLessonOfNextModule ? (
            <button 
              onClick={handleContinueToNextModule}
              className="continue-btn primary-btn"
            >
              Continue to {nextModule.title}
            </button>
          ) : (
            <Link to="/lessons" className="lessons-btn primary-btn">
              Return to Lesson Index
            </Link>
          )}
          
          <Link to="/lessons" className="secondary-btn">
            Browse All Lessons
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ModuleWrapUp;