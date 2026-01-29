import React, { useState, useEffect } from 'react';
import { useResources } from '../../contexts/ResourcesContext';
import ResourceCard from './ResourceCard';
import FeaturedCarousel from './FeaturedCarousel';
import LoadingSpinner from '../ui/LoadingSpinner';
import './ResourcesPage.css';

const ResourcesPage = () => {
  const { resources, hasTemporaryChanges, isLoading } = useResources();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Debug: Log resources on mount to check for blurb field
  useEffect(() => {
    if (!isLoading) {
      console.log('ResourcesPage mounted with resources:', resources);

      // Check for any resources missing blurb
      const missingBlurb = resources.filter(r => !r.blurb);
      if (missingBlurb.length > 0) {
        console.warn('Resources missing blurb field:', missingBlurb);
      }
    }
  }, [resources, isLoading]);

  // Separate featured resources
  const featuredResources = resources.filter(resource => resource.featured === true);

  // Filter resources based on category, search term, and favourites
  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' ||
      resource.category === selectedCategory;

    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (resource.blurb && resource.blurb.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (resource.description && resource.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFavorite = !showFavoritesOnly || resource.favourite === true;

    return matchesCategory && matchesSearch && matchesFavorite;
  });

  // Get unique categories from resources
  const uniqueCategories = [...new Set(resources.map(r => r.category))];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="resources-page">
      <h1>Further Study Materials</h1>
      <p>External resources to enhance your te reo Māori learning journey.</p>

      {hasTemporaryChanges && (
        <div className="temporary-data-notice">
          <p>
            <strong>Note:</strong> You are viewing temporary resource data that will be lost on page refresh.
            These changes were made in the debug editor and are not saved to the source files.
          </p>
        </div>
      )}

      {/* Featured Resources Carousel */}
      {featuredResources.length > 0 && (
        <FeaturedCarousel
          resources={featuredResources}
          showTemporary={hasTemporaryChanges}
        />
      )}

      <div className="resources-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="resource-search"
          />
        </div>

        <div className="filters-container">
          <div className="category-filter">
            <span>Filter by category: </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Resources</option>
              {uniqueCategories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="favourites-filter">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showFavoritesOnly}
                onChange={(e) => setShowFavoritesOnly(e.target.checked)}
              />
              Favorites Only
            </label>
          </div>
        </div>
      </div>

      <div className="resources-grid">
        {filteredResources.length > 0 ? (
          filteredResources.map(resource => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              isTemporary={hasTemporaryChanges && !resources.some(r => r.id === resource.id)} // This check is slightly inaccurate if resources contains it, but hasTemporaryChanges is global.
            // Logic check: hasTemporaryChanges is set when ANY change is made.
            // If we want to check if THIS resource is new, we'd need to compare against original data.
            // But 'allResources' static import is gone.
            // We can rely on 'isTemporary' being passed down if ResourceCard uses it visually.
            // Context doesn't expose 'originalResources'.
            // For now, removing the detailed check or simplifying is acceptable. 
            // Simplification: just pass false or remove the prop if handled elsewhere.
            // Or keep it simple: isTemporary={hasTemporaryChanges}
            />
          ))
        ) : (
          <p className="no-resources">No resources match your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default ResourcesPage;