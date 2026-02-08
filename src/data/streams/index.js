
import { getVersion } from '../../utils/version';

// Cache the promise to prevent duplicate requests
let fetchStreamsPromise = null;

// Helper to clear cache (e.g. for forced refresh)
export const invalidateStreamsCache = () => {
  fetchStreamsPromise = null;
};

/**
 * Fetch streams from the JSON file
 * @param {boolean} forceRefresh - specific handling to bypass cache
 * @returns {Promise<Array>}
 */
export const fetchStreams = async (forceRefresh = false) => {
  if (forceRefresh) {
    invalidateStreamsCache();
  }

  // Return existing promise if already in flight and not forcing refresh
  if (fetchStreamsPromise && !forceRefresh) {
    return fetchStreamsPromise;
  }

  fetchStreamsPromise = (async () => {
    try {
      const version = await getVersion();
      const response = await fetch(`/data/streams.json?v=${version}`);
      
      if (!response.ok) {
        throw new Error(`Failed to load streams: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching streams:', error);
      fetchStreamsPromise = null; // Reset on failure so we can try again
      return [];
    }
  })();

  return fetchStreamsPromise;
};
