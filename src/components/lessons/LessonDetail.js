import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import { useLessons } from '../../contexts/LessonContext'; // Import LessonContext hook
import EndOfLessonModal from './EndOfLessonModal';
import SlideElement from './elements/SlideElement';
import './LessonDetail.css';


const LessonDetail = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { progress, completeLesson, setCurrentLesson, setCurrentSlide: updateProgressSlide, completeExerciseInLesson } = useProgress();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [exerciseInProgress, setExerciseInProgress] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [lessonExerciseScores, setLessonExerciseScores] = useState([]);

  // We now use the dedicated MarkdownWithGlossary component
  // for rendering markdown content with glossary links

  // Use the LessonContext
  const { findLessonById, findNextLesson, hasTemporaryChanges, loadLesson } = useLessons();

  // Find the current lesson using the context
  const lesson = findLessonById(lessonId);
  const [contentLoading, setContentLoading] = useState(false);

  // Load lesson content if missing
  useEffect(() => {
    if (lesson && !lesson.content && !contentLoading) {
      console.log(`Loading content for lesson ${lessonId}...`);
      setContentLoading(true);
      loadLesson(lessonId).then(() => {
        setContentLoading(false);
      });
    }
  }, [lesson, lessonId, loadLesson, contentLoading]);

  // Get the next lesson using the context
  const nextLesson = findNextLesson(lessonId);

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
    if (lesson && lesson.content) {
      // Check if there's a saved position for this lesson
      if (lesson.content && progress.currentLesson === lessonId && progress.currentSlide !== undefined) {
        setCurrentSlide(progress.currentSlide);
        console.log('Restoring saved slide position:', progress.currentSlide);

        // Check if current slide contains an exercise
        // If it does, don't immediately set exerciseInProgress to false
        const slideIndex = progress.currentSlide;
        const slidesWithExercises = lesson.content.map((slide, index) => {
          const hasExercise = slide.elements && slide.elements.some(el => el.type === 'exercise-ref');
          return { index, hasExercise };
        });

        const currentSlideHasExercise = slideIndex < slidesWithExercises.length &&
          slidesWithExercises[slideIndex].hasExercise;

        console.log('Current slide has exercise:', currentSlideHasExercise);

        // Initialize exercise in progress state based on current slide
        if (!currentSlideHasExercise) {
          setExerciseInProgress(false);
        }
      } else {
        setCurrentSlide(0);
        // New lesson load always starts with navigation unblocked
        setExerciseInProgress(false);
        console.log('Resetting to first slide on lesson change or initial load');
      }
    }
  }, [lesson, progress.currentLesson, progress.currentSlide, lessonId]);

  // Check for exercises in the current slide whenever the slide changes
  useEffect(() => {
    if (lesson && lesson.content && currentSlide < lesson.content.length) {
      const currentContent = lesson.content[currentSlide];
      const hasExercise = currentContent.elements && currentContent.elements.some(el => el.type === 'exercise-ref');

      // If there's no exercise in this slide, make sure navigation is enabled
      if (!hasExercise) {
        setExerciseInProgress(false);
      }
      console.log('Slide changed, has exercise:', hasExercise);
    }
  }, [lesson, currentSlide]);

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

  // Show loading if content is being fetched
  if (!lesson.content) {
    return (
      <div className="lesson-detail loading">
        <div className="loading-spinner">Loading lesson content...</div>
      </div>
    );
  }

  // Handle completion of an exercise within the lesson
  const handleExerciseComplete = (lessonId, exerciseId, score) => {
    // Handle null or undefined scores
    const scoreInput = score === null || score === undefined ? 0 : score;

    // Force score to be a valid number using Number constructor
    const numericScore = isNaN(Number(scoreInput)) ? 0 : Number(scoreInput);

    console.log('Exercise completed in lesson:', {
      lessonId,
      exerciseId,
      originalScore: score,
      numericScore,
      scoreType: typeof score,
      scoreIsNull: score === null,
      scoreIsNaN: isNaN(Number(score))
    });

    // Save the completion to progress context with the validated numeric score
    completeExerciseInLesson(lessonId, exerciseId, numericScore);

    // Store the exercise score for end-of-lesson summary
    console.log('Storing exercise score (validated numeric):', numericScore, 'type:', typeof numericScore);

    setLessonExerciseScores(prev => [
      ...prev,
      { exerciseId, score: numericScore }
    ]);

    // Immediately unblock navigation to improve transition speed
    setExerciseInProgress(false);
  };

  // Continue after an exercise
  const handleExerciseContinue = () => {
    console.log('Exercise continue handled in LessonDetail');

    // Unblock navigation immediately
    setExerciseInProgress(false);

    // Advance to the next slide immediately
    if (currentSlide < lesson.content.length - 1) {
      const newSlide = currentSlide + 1;
      console.log(`Moving from slide ${currentSlide} to slide ${newSlide}`);
      setCurrentSlide(newSlide);
      updateProgressSlide(newSlide);
    } else {
      console.log('Already at the last slide, not advancing');
    }
  };

  const handleNextSlide = () => {
    // Don't allow navigation when an exercise is in progress
    if (exerciseInProgress) return;
    if (currentSlide < lesson.content.length - 1) {
      const newSlide = currentSlide + 1;
      setCurrentSlide(newSlide);
      updateProgressSlide(newSlide);
      // Scroll managed by the useEffect above
    } else {
      // Last slide, mark lesson as complete
      completeLesson(lessonId);

      // Check if this lesson has an associated exercise
      const hasExercise = !!lesson.exercise;

      // Log for debugging
      console.log('Current lesson:', lessonId);
      console.log('Has exercise:', hasExercise);
      console.log('Exercise ID:', lesson.exercise);

      if (hasExercise) {
        // If there's an exercise, always navigate to it immediately
        // regardless of whether it's been completed before
        console.log('Navigating to exercise:', lesson.exercise);
        navigate(`/exercises/${lesson.exercise}`);
      } else {
        // Only show completion modal if there's no exercise
        console.log('No exercise associated with this lesson, showing completion modal');
        setShowCompletionModal(true);
      }
    }
  };

  const handlePrevSlide = () => {
    // Always allow Previous button to work, even during exercises
    if (currentSlide > 0) {
      const newSlide = currentSlide - 1;
      setCurrentSlide(newSlide);
      updateProgressSlide(newSlide);
      // Scroll managed by the useEffect above

      // Reset exercise in progress if navigating away from an exercise slide
      setExerciseInProgress(false);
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

  // Handle closing the completion modal
  const handleCloseModal = () => {
    setShowCompletionModal(false);
  };

  return (
    <div className="lesson-detail">
      {showCompletionModal && (
        <EndOfLessonModal
          lesson={lesson}
          onClose={handleCloseModal}
          exerciseScores={lessonExerciseScores}
        />
      )}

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

        {hasTemporaryChanges && (
          <div className="temporary-data-notice">
            <p>
              <strong>Note:</strong> You are viewing temporary lesson data that will be lost on page refresh.
              These changes were made in the debug editor and are not saved to the source files.
            </p>
          </div>
        )}
      </div>

      <div className="lesson-content card">
        <h3>{currentContent.title}</h3>

        {/* Render slide elements */}
        <div className="slide-elements">
          {currentContent.elements && currentContent.elements.map((element, index) => {
            // Check if we need to add a separator between consecutive text blocks
            let separator = null;
            if (index > 0) {
              const prevElement = currentContent.elements[index - 1];
              if (element.type === 'text' && prevElement.type === 'text') {
                separator = <hr className="text-separator" />;
              }
            }

            // For exercise elements, add lessonId and handlers
            if (element.type === 'exercise-ref') {
              // Set exercise in progress state directly
              // This will be reset when the exercise is completed
              if (!exerciseInProgress) {
                console.log('Setting exercise in progress for:', element.exerciseId);
                setExerciseInProgress(true);
              }

              return (
                <React.Fragment key={index}>
                  {separator}
                  <SlideElement
                    element={{
                      ...element,
                      lessonId: lessonId,
                      onComplete: handleExerciseComplete
                    }}
                    onContinue={handleExerciseContinue}
                  />
                </React.Fragment>
              );
            }
            
            return (
              <React.Fragment key={index}>
                {separator}
                <SlideElement element={element} />
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="lesson-navigation">
        <button
          onClick={handlePrevSlide}
          className="nav-btn secondary-btn"
          disabled={currentSlide === 0}
        >
          Previous
        </button>

        <button
          onClick={handleNextSlide}
          className="nav-btn primary-btn"
          disabled={exerciseInProgress}
        >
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