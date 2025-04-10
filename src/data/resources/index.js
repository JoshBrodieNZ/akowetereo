import dictionary from './lists/dictionary.js';
import grammar from './lists/grammar';
import learning from './lists/learning';
import guide from './lists/guide.js';
import community from './lists/community.js'
// Import other resource lists as needed

const allResources = [
  ...dictionary.resources,
  ...grammar.resources,
  ...learning.resources,
  ...guide.resources,
  ...community.resources
  // Spread other resource lists
];

export const resourceCategories = [
  dictionary,
  grammar,
  learning,
  guide,
  community
  // Other categories
];

export default allResources;