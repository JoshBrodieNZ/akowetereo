
// Helper to get version for cache busting
// This prevents multiple fetch calls from hitting the version file repeatedly
let cachedVersion = null;
let versionPromise = null;

/**
 * Get the current application data version
 * Uses a singleton promise pattern to prevent race conditions on initial load
 * @returns {Promise<string>} The version string or timestamp fallback
 */
export const getVersion = async () => {
    // Return cached version if already resolved
    if (cachedVersion) return cachedVersion;
    
    // Return existing promise if fetch is already in progress
    if (versionPromise) return versionPromise;
    
    // Create new promise to fetch version
    versionPromise = (async () => {
      try {
          // Always bust cache for version file itself
          const res = await fetch(`/data/version.json?t=${Date.now()}`);
          if (res.ok) {
              const data = await res.json();
              cachedVersion = data.version;
              return data.version;
          }
      } catch (e) {
          console.warn('Failed to load version info', e);
      }
      
      const fallback = Date.now().toString(); // Fallback to timestamp if version fails
      cachedVersion = fallback;
      return fallback;
    })();
    
    return versionPromise;
};
