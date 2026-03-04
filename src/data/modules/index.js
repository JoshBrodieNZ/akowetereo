
import { getVersion } from '../../utils/version';

// Cache the promise to prevent duplicate requests
let fetchModulesPromise = null;

// Helper to clear cache (e.g. for forced refresh)
export const invalidateModulesCache = () => {
  fetchModulesPromise = null;
};

/**
 * Fetch modules from the JSON file
 * @param {boolean} forceRefresh - specific handling to bypass cache
 * @returns {Promise<Array>}
 */
export const fetchModules = async (forceRefresh = false) => {
  if (forceRefresh) {
    invalidateModulesCache();
  }

  // Return existing promise if already in flight and not forcing refresh
  if (fetchModulesPromise && !forceRefresh) {
    return fetchModulesPromise;
  }

  fetchModulesPromise = (async () => {
    try {
      const version = await getVersion();
      const response = await fetch(`/data/modules.json?v=${version}`);
      
      if (!response.ok) {
        throw new Error(`Failed to load modules: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching modules:', error);
      fetchModulesPromise = null; // Reset on failure so we can try again
      return [];
    }
  })();

  return fetchModulesPromise;
};
