import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { lessonsData, findLessonById } from '../../data/lessons'; // Updated import
import SentenceHighlighter from './SentenceHighlighter';
import GlossaryLink from '../glossary/GlossaryLink';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './LessonDetail.css';


const LessonDetail = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { progress, completeLesson, setCurrentLesson } = useContext(ProgressContext);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // We now use the dedicated MarkdownWithGlossary component
  // for rendering markdown content with glossary links
  
  // Find the current lesson
  const lesson = findLessonById(lessonId);
  
  // Find the next lesson directly from the lessons array
  const getNextLesson = (currentId) => {
    const currentIndex = lessonsData.findIndex(lesson => lesson.id === currentId);
    return (currentIndex >= 0 && currentIndex < lessonsData.length - 1) ? lessonsData[currentIndex + 1] : null;
  };
  
  // Get the next lesson
  const nextLesson = getNextLesson(lessonId);
  
  // Set current lesson in progress when lesson ID changes
  // Using a ref to track if we've already set this lesson id to avoid multiple calls
  const previousLessonIdRef = React.useRef(null);
  
  useEffect(() => {
    // Only set the current lesson if the ID has changed and is valid
    if (lessonId && lessonId !== previousLessonIdRef.current) {
      setCurrentLesson(lessonId);
      previousLessonIdRef.current = lessonId;
    }
  }, [lessonId, setCurrentLesson]);
  
  // When navigating to a new lesson, always start at the first slide
  // This only happens on initial render or when lesson changes
  useEffect(() => {
    if (lesson) {
      setCurrentSlide(0);
      console.log('Resetting to first slide on lesson change or initial load');
    }
  }, [lesson?.id]);
  
  // Scroll to top when changing lessons or slides
  useEffect(() => {
    // Only scroll to top on initial lesson load or slide change
    window.scrollTo(0, 0);
  }, [lessonId, currentSlide]);
  
  // Add debugging logs
  console.log('Lesson ID:', lessonId);
  console.log('Current Lesson:', lesson);
  console.log('Next Lesson:', nextLesson);
  
  if (!lesson) {
    return (
      <div className="lesson-not-found">
        <h2>Lesson Not Found</h2>
        <p>The lesson you're looking for doesn't exist.</p>
        <Link to="/lessons" className="primary-btn">Back to Lessons</Link>
      </div>
    );
  }
  
  const handleNextSlide = () => {
    if (currentSlide < lesson.content.length - 1) {
      setCurrentSlide(currentSlide + 1);
      // Scroll managed by the useEffect above
    } else {
      // Last slide, mark lesson as complete
      completeLesson(lessonId);
      
      // Log current lesson and next lesson for debugging
      console.log('Current lesson:', lessonId);
      console.log('Next lesson available:', nextLesson ? nextLesson.id : 'none');
      
      // NAVIGATION LOGIC: This section determines where to go after completing a lesson
      // If there's an exercise for this lesson, go to it
      if (lesson.exercise) {
        console.log(`Navigating to exercise: ${lesson.exercise}`);
        navigate(`/exercises/${lesson.exercise}`);
      } else if (nextLesson && nextLesson.id) {
        // Go to next lesson if available and valid (ONLY IF NO EXERCISE EXISTS)
        console.log(`No exercise found, navigating to next lesson: ${nextLesson.id}`);
        navigate(`/lessons/${nextLesson.id}`);
      } else {
        // Go back to lessons list if no next lesson
        console.log('No next lesson found, returning to lessons list');
        navigate('/lessons');
      }
    }
  };
  
  const handlePrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      // Scroll managed by the useEffect above
    }
  };
  
  // Validate currentSlide before accessing content to prevent errors
  const validSlideIndex = lesson && lesson.content ? 
    Math.min(currentSlide, lesson.content.length - 1) : 0;
  
  const currentContent = lesson?.content?.[validSlideIndex];
  
  // Ensure we have a valid lesson and content
  if (!lesson || !lesson.content || !currentContent) {
    // If lesson has valid ID but invalid content, navigate back to lessons list
    console.error('Invalid lesson data:', { lesson, currentSlide, validSlideIndex });
    navigate('/lessons');
    return null;
  }
  
  return (
    <div className="lesson-detail">
      <div className="lesson-header">
        <h2>{lesson.title}</h2>
        <div className="lesson-progress">
          <div className="progress-text">
            {currentSlide + 1} of {lesson.content.length}
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentSlide + 1) / lesson.content.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <div className="lesson-content card">
        <h3>{currentContent.title}</h3>
        {currentContent.text && (
          <div className="lesson-text">
            <MarkdownWithGlossary text={currentContent.text} />
          </div>
        )}
        
        {currentContent.explanation && (
          <div className="explanation-box">
            <h4>Explanation</h4>
            <div className="explanation-content">
              <MarkdownWithGlossary text={currentContent.explanation} />
            </div>
          </div>
        )}
        
        {currentContent.examples && currentContent.examples.map((example, index) => {
          const hasBreakdown = example.breakdown && 
            Object.values(example.breakdown).some(level => level && level.length > 0);
          
          return (
            <div key={index} className="example-box">
              <h4>{example.sentence}</h4>
              
              {/* Translation is always displayed the same way */}
              <div className="simple-example">
                <p className="sentence-translation">
                  <strong>Translation:</strong> {example.translation}
                </p>
              </div>
              
              {/* Display the sentence analyzer only if breakdown exists */}
              {hasBreakdown && (
                <SentenceHighlighter 
                  sentence={example.sentence}
                  translation={example.translation}
                  breakdown={example.breakdown}
                />
              )}
              
              {example.note && (
                <div className="example-note">
                <MarkdownWithGlossary text={example.note} />
              </div>
              )}
            </div>
          );
        })}
        
        {currentContent.note && (
          <div className="note-box">
            <div className="note-text">
              <span className="note-label">Note:</span>
              <MarkdownWithGlossary text={currentContent.note} />
            </div>
          </div>
        )}
      </div>
      
      <div className="lesson-navigation">
        <button 
          onClick={handlePrevSlide} 
          className="nav-btn secondary-btn"
          disabled={currentSlide === 0}
        >
          Previous
        </button>
        
        <button onClick={handleNextSlide} className="nav-btn primary-btn">
          {currentSlide < lesson.content.length - 1 ? 'Next' : 'Complete Lesson'}
        </button>
      </div>
      
      <div className="lesson-menu">
        <Link to="/lessons" className="back-link">Back to Lessons</Link>
      </div>
    </div>
  );
};

export default LessonDetail;