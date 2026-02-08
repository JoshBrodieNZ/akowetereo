import { getVersion } from '../../utils/version';

// This file dynamically imports all exercise modules and exports them as an array

// INITIAL EMPTY STATE
// This will be populated by the Context via fetch
export const exercisesData = [];

// Cache the promise to prevent duplicate requests
let fetchExercisesPromise = null;

/**
 * Fetch exercises from the JSON file
 * @param {boolean} forceRefresh - specific handling to bypass cache
 * @returns {Promise<Array>}
 */
export const fetchExercises = async (forceRefresh = false) => {
  if (forceRefresh) {
    fetchExercisesPromise = null;
  }

  // Return existing promise if already in flight
  if (fetchExercisesPromise && !forceRefresh) {
    return fetchExercisesPromise;
  }

  fetchExercisesPromise = (async () => {
    try {
      const version = await getVersion();
      const response = await fetch(`/data/exercises.json?v=${version}`);
      
      if (!response.ok) {
        throw new Error(`Failed to load exercises: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercises:', error);
      fetchExercisesPromise = null; // Reset on failure
      return [];
    }
  })();

  return fetchExercisesPromise;
};