import React, { useContext, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useStreams } from '../../contexts/StreamContext';
import { useLessons } from '../../contexts/LessonContext';
import './StreamWrapUp.css';

/**
 * StreamWrapUp component
 * 
 * This component displays a summary and wrap-up page for a lesson stream.
 * It shows key points learned, completion status, and navigation options.
 */
const StreamWrapUp = () => {
  const { streamId } = useParams();
  const navigate = useNavigate();
  const { progress, completeStream } = useContext(ProgressContext);
  const { streams, findStreamById } = useStreams();
  const { findLessonById } = useLessons();
  
  // Find the current stream
  const stream = findStreamById(streamId);
  
  // Find the next stream if available
  const currentStreamIndex = streams.findIndex(s => s.id === streamId);
  const nextStream = (currentStreamIndex !== -1 && currentStreamIndex < streams.length - 1)
    ? streams[currentStreamIndex + 1]
    : null;
  
  // Get first lesson of next stream
  const firstLessonOfNextStream = nextStream && nextStream.lessons.length > 0
    ? findLessonById(nextStream.lessons[0]) 
    : null;
    
  // Mark the stream as complete if all lessons are completed
  useEffect(() => {
    if (stream && stream.lessons.length > 0) {
      const allLessonsCompleted = stream.lessons.every(lessonId => 
        progress.completedLessons.includes(lessonId)
      );
      
      if (allLessonsCompleted) {
        console.log(`Marking stream ${stream.id} as completed - all lessons are done`);
        completeStream(stream.id);
      } else {
        console.log(`Stream ${stream.id} not fully completed:`, {
          totalLessons: stream.lessons.length,
          completedLessons: stream.lessons.filter(id => progress.completedLessons.includes(id)).length
        });
      }
    }
  }, [stream, progress.completedLessons, completeStream]);
  
  if (!stream || !stream.wrapUpContent) {
    return (
      <div className="stream-wrap-up-error">
        <h2>Stream Not Found</h2>
        <p>The lesson stream you're looking for doesn't exist or is missing wrap-up content.</p>
        <Link to="/lessons" className="primary-btn">Back to Lessons</Link>
      </div>
    );
  }
  
  const { title, summary, keyPoints, nextSteps } = stream.wrapUpContent;
  
  // Calculate stream completion
  const lessonCount = stream.lessons.length;
  const completedCount = stream.lessons.filter(id => progress.completedLessons.includes(id)).length;
  const completionPercentage = Math.round((completedCount / lessonCount) * 100);
  const isStreamCompleted = completedCount === lessonCount;
  
  // Handle navigation to next stream
  const handleContinueToNextStream = () => {
    if (firstLessonOfNextStream) {
      navigate(`/lessons/${firstLessonOfNextStream.id}`);
    } else if (nextStream) {
      navigate(`/streams/${nextStream.id}/wrap-up`);
    }
  };
  
  return (
    <div className="stream-wrap-up">
      <h2>{title}</h2>
      
      <div className="wrap-up-card card">
        {/* Stream completion status */}
        <div className="stream-completion-status">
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
            <h3>Stream Progress</h3>
            <p className="completion-stats">
              <strong>{completedCount}</strong> of <strong>{lessonCount}</strong> lessons completed
            </p>
            {!isStreamCompleted && (
              <Link to="/lessons" className="remaining-lessons-link">
                View remaining lessons
              </Link>
            )}
          </div>
        </div>
        
        {/* Stream summary */}
        <div className="stream-summary">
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
          {nextStream && firstLessonOfNextStream ? (
            <button 
              onClick={handleContinueToNextStream}
              className="continue-btn primary-btn"
            >
              Continue to {nextStream.title}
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

export default StreamWrapUp;