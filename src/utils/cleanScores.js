/**
 * Utility to clean up invalid scores in localStorage progress data
 */

// Key used for storing progress data in localStorage
const STORAGE_KEY = 'teReoGrammarProgress';

/**
 * Fixes all invalid scores in the progress data
 * Use this to repair progress data that has null or invalid scores
 */
export const fixAllScores = () => {
  const savedProgress = localStorage.getItem(STORAGE_KEY);
  if (!savedProgress) {
    console.log('No progress data found in localStorage');
    return;
  }
  
  try {
    const progress = JSON.parse(savedProgress);
    
    // Fix main score
    if (progress.score === null || progress.score === undefined || 
        typeof progress.score !== 'number' || isNaN(progress.score)) {
      console.log('Fixing invalid main score:', progress.score);
      progress.score = 0;
    }
    
    // Fix scores in lessonExercises
    let updatedScores = 0;
    if (progress.lessonExercises) {
      Object.keys(progress.lessonExercises).forEach(key => {
        const exercise = progress.lessonExercises[key];
        if (exercise && (exercise.score === null || exercise.score === undefined || 
                         isNaN(Number(exercise.score)))) {
          console.log(`Fixing invalid score for ${key}:`, exercise.score);
          exercise.score = 0;
          updatedScores++;
        }
      });
    }
    
    // Save fixed progress
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    console.log(`Progress data fixed: updated ${updatedScores} exercise scores`);
    
    // Force page reload
    window.location.reload();
  } catch (error) {
    console.error('Failed to fix scores:', error);
  }
};

/**
 * Calculates and updates the total score based on individual exercise scores
 * Use this to recalculate the total score if it doesn't match the sum of exercise scores
 */
export const recalculateTotalScore = () => {
  const savedProgress = localStorage.getItem(STORAGE_KEY);
  if (!savedProgress) {
    console.log('No progress data found in localStorage');
    return;
  }
  
  try {
    const progress = JSON.parse(savedProgress);
    
    // Calculate total from lessonExercises
    let totalScore = 0;
    if (progress.lessonExercises) {
      Object.keys(progress.lessonExercises).forEach(key => {
        const exercise = progress.lessonExercises[key];
        if (exercise && typeof exercise.score === 'number' && !isNaN(exercise.score)) {
          totalScore += exercise.score;
        }
      });
    }
    
    // Add scores from completedExercises if they have scores
    if (progress.completedExercises && Array.isArray(progress.completedExercises)) {
      // This would require additional data structure to store scores for these
    }
    
    console.log(`Recalculated total score: ${totalScore} (was: ${progress.score})`);
    progress.score = totalScore;
    
    // Save updated progress
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    console.log('Total score recalculated and saved');
    
    // Force page reload
    window.location.reload();
  } catch (error) {
    console.error('Failed to recalculate total score:', error);
  }
};