// This file dynamically fetches resources from the JSON file

// INITIAL EMPTY STATE
export const resourcesData = [];

/**
 * Fetch resources from the JSON file
 * @returns {Promise<Array>}
 */
export const fetchResources = async () => {
  try {
    const response = await fetch('/data/resources.json');
    if (!response.ok) {
      throw new Error(`Failed to load resources: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching resources:', error);
    return [];
  }
};

// Default export for backward compatibility, though using fetchResources is preferred
// This will be an empty array until updated, so consumers MUST start using fetchResources
export default resourcesData;