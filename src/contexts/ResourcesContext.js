import React, { createContext, useContext, useState } from 'react';
import allResources, { resourceCategories } from '../data/resources';

const ResourcesContext = createContext();

export const useResources = () => useContext(ResourcesContext);

export const ResourcesProvider = ({ children }) => {
  // Initialize with data from the resource files
  // Note: Changes made in the debug editor are temporary and not saved to files
  const [resources, setResources] = useState(allResources);
  const [categories, setCategories] = useState(resourceCategories);
  
  // Track if we're displaying modified data
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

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
  
  // Reset resources to the original data from files
  const resetResources = () => {
    setResources(allResources);
    setCategories(resourceCategories);
    setHasTemporaryChanges(false);
  };

  // Function to generate code export for resources
  const generateResourcesCode = (selectedCategoryId = null) => {
    // Filter resources by category if specified
    const filteredResources = selectedCategoryId 
      ? resources.filter(r => {
          const category = categories.find(c => 
            c.resources.some(cr => cr.id === r.id)
          );
          return category && category.id === selectedCategoryId;
        })
      : resources;
    
    // Group resources by category
    const resourcesByCategory = {};
    
    filteredResources.forEach(resource => {
      const category = categories.find(c => 
        c.resources.some(cr => cr.id === resource.id)
      );
      
      if (category) {
        if (!resourcesByCategory[category.id]) {
          resourcesByCategory[category.id] = [];
        }
        resourcesByCategory[category.id].push(resource);
      }
    });
    
    // Generate code for each category
    let code = '';
    
    Object.keys(resourcesByCategory).forEach(categoryId => {
      const category = categories.find(c => c.id === categoryId);
      const resourcesInCategory = resourcesByCategory[categoryId];
      
      code += `// ${category.title}\n`;
      code += `export default {\n`;
      code += `  id: '${category.id}',\n`;
      code += `  title: '${category.title}',\n`;
      code += `  description: '${category.description}',\n`;
      code += `  resources: [\n`;
      
      resourcesInCategory.forEach((resource, index) => {
        code += `    {\n`;
        code += `      id: '${resource.id}',\n`;
        code += `      title: '${resource.title}',\n`;
        code += `      url: '${resource.url || ''}',\n`;
        code += `      imageSrc: '${resource.imageSrc || ''}',\n`;
        code += `      blurb: ${JSON.stringify(resource.blurb || '')},\n`;
        
        // Format the description to preserve markdown formatting
        const descriptionLines = resource.description.split('\n');
        if (descriptionLines.length === 1) {
          code += `      description: ${JSON.stringify(resource.description)},\n`;
        } else {
          code += `      description: \`${resource.description.replace(/\`/g, '\\`')}\`,\n`;
        }
        code += `      category: '${resource.category}',\n`;
        code += `      tags: ${JSON.stringify(resource.tags)},\n`;
        code += `      favorite: ${resource.favorite ? 'true' : 'false'}\n`;
        code += `    }${index < resourcesInCategory.length - 1 ? ',' : ''}\n`;
      });
      
      code += `  ]\n`;
      code += `};\n\n`;
    });
    
    return code;
  };

  const value = {
    resources,
    categories,
    addResource,
    updateResource,
    deleteResource,
    resetResources,
    hasTemporaryChanges,
    generateResourcesCode
  };

  return (
    <ResourcesContext.Provider value={value}>
      {children}
    </ResourcesContext.Provider>
  );
};