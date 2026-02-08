import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchResources } from '../data/resources';

const ResourcesContext = createContext();

export const useResources = () => useContext(ResourcesContext);

export const ResourcesProvider = ({ children }) => {
  // Initialize with empty state
  const [resources, setResources] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Track if we're displaying modified data
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setIsLoading(true);
        const data = await fetchResources();

        if (mounted) {
          setResources(data);

          // Extract unique categories from the data
          const uniqueCategories = [...new Set(data.map(r => r.category))].map(id => ({
            id,
            title: id.charAt(0).toUpperCase() + id.slice(1),
            description: '' // JSON doesn't store category metadata currently.
          }));

          setCategories(uniqueCategories);
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error("Failed to load resources:", err);
          setError(err);
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  // Function to add a resource (temporary, until page refresh)
  const addResource = (newResource) => {
    setResources(prev => [...prev, newResource]);
    setHasTemporaryChanges(true);
  };

  // Function to update a resource (temporary, until page refresh)
  const updateResource = (updatedResource) => {
    setResources(prev =>
      prev.map(resource =>
        resource.id === updatedResource.id ? updatedResource : resource
      )
    );
    setHasTemporaryChanges(true);
  };

  // Function to delete a resource (temporary, until page refresh)
  const deleteResource = (resourceId) => {
    setResources(prev => prev.filter(resource => resource.id !== resourceId));
    setHasTemporaryChanges(true);
  };

  // Reset resources re-fetches the data
  const resetResources = () => {
    setIsLoading(true);
    fetchResources(true).then(data => {
      setResources(data);
      const uniqueCategories = [...new Set(data.map(r => r.category))].map(id => ({
        id,
        title: id.charAt(0).toUpperCase() + id.slice(1),
        description: ''
      }));
      setCategories(uniqueCategories);
      setHasTemporaryChanges(false);
      setIsLoading(false);
    });
  };

  // Generate JSON export for all resources
  const generateJsonExport = () => {
    return JSON.stringify(resources, null, 2);
  };

  const value = {
    resources,
    categories,
    isLoading,
    error,
    addResource,
    updateResource,
    deleteResource,
    resetResources,
    hasTemporaryChanges,
    generateJsonExport
  };

  return (
    <ResourcesContext.Provider value={value}>
      {children}
    </ResourcesContext.Provider>
  );
};