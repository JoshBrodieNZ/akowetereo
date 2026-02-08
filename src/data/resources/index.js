import { getVersion } from '../../utils/version';

// This file dynamically fetches resources from the JSON file

// INITIAL EMPTY STATE
export const resourcesData = [];

// Cache the promise to prevent duplicate requests
let fetchResourcesPromise = null;

// Helper to clear cache
export const invalidateResourcesCache = () => {
    fetchResourcesPromise = null;
};

/**
 * Fetch resources from the JSON file
 * @param {boolean} forceRefresh - specific handling to bypass cache
 * @returns {Promise<Array>}
 */
export const fetchResources = async (forceRefresh = false) => {
  if (forceRefresh) {
    invalidateResourcesCache();
  }

  // Return existing promise if already in flight and not forcing refresh
  if (fetchResourcesPromise && !forceRefresh) {
    return fetchResourcesPromise;
  }

  fetchResourcesPromise = (async () => {
    try {
      const version = await getVersion();
      const response = await fetch(`/data/resources.json?v=${version}`);
      
      if (!response.ok) {
        throw new Error(`Failed to load resources: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching resources:', error);
      fetchResourcesPromise = null; // Reset on failure
      return [];
    }
  })();

  return fetchResourcesPromise;
};

// Default export for backward compatibility, though using fetchResources is preferred
// This will be an empty array until updated, so consumers MUST start using fetchResources
export default resourcesData;