// This file dynamically imports all exercise modules and exports them as an array

// INITIAL EMPTY STATE
// This will be populated by the Context via fetch
export const exercisesData = [];

/**
 * Fetch exercises from the JSON file
 * @returns {Promise<Array>}
 */
export const fetchExercises = async () => {
  try {
    const response = await fetch('/data/exercises.json');
    if (!response.ok) {
      throw new Error(`Failed to load exercises: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exercises:', error);
    return [];
  }
};