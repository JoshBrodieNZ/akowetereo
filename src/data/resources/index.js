import onlineResources from './lists/online-resources';
import books from './lists/books';
import libraries from './lists/libraries';
import standalone from './lists/standalone';
// Import other resource lists as needed

const allResources = [
  ...onlineResources.resources,
  ...books.resources,
  ...libraries.resources,
  ...standalone.resources,
  // Spread other resource lists
];

export const resourceCategories = [
  onlineResources,
  books,
  libraries,
  standalone,
  // Other categories
];

export default allResources;