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

  // Function to generate code export for a specific category
  const generateResourcesCodeForCategory = (categoryId) => {
    // Find the category
    const category = categories.find(c => c.id === categoryId) || {
      id: categoryId,
      title: categoryId.charAt(0).toUpperCase() + categoryId.slice(1),
      description: ''
    };
    
    // Find resources for this category
    const resourcesInCategory = resources.filter(r => r.category === categoryId);
    console.log(`Resources for category ${categoryId}:`, resourcesInCategory.length);
    
    if (resourcesInCategory.length === 0) {
      console.log(`No resources found for category: ${categoryId}`);
      return '';
    }
    
    // Generate code for the category
    let code = '';
    
    // Use safe string operations
    code += '// ' + category.title + '\n';
    code += 'export default {\n';
    code += '  id: ' + JSON.stringify(category.id) + ',\n';
    code += '  title: ' + JSON.stringify(category.title) + ',\n';
    code += '  description: ' + JSON.stringify(category.description || '') + ',\n';
    code += '  resources: [\n';
    
    resourcesInCategory.forEach((resource, index) => {
      code += '    {\n';
      code += '      id: ' + JSON.stringify(resource.id) + ',\n';
      code += '      title: ' + JSON.stringify(resource.title) + ',\n';
      code += '      url: ' + JSON.stringify(resource.url || '') + ',\n';
      code += '      imageSrc: ' + JSON.stringify(resource.imageSrc || '') + ',\n';
      
      // Include imageOffset if it exists
      if (resource.imageOffset !== undefined) {
        code += '      imageOffset: ' + resource.imageOffset + ',\n';
      }
      code += '      blurb: ' + JSON.stringify(resource.blurb || '') + ',\n';
      
      // Handle description safely
      const safeDescription = resource.description || '';
      code += '      description: ' + JSON.stringify(safeDescription) + ',\n';
      code += '      category: ' + JSON.stringify(resource.category) + ',\n';
      code += '      tags: ' + JSON.stringify(resource.tags || []) + ',\n';
      code += '      favourite: ' + (resource.favourite ? 'true' : 'false') + ',\n';
      code += '      featured: ' + (resource.featured ? 'true' : 'false') + '\n';
      code += '    }' + (index < resourcesInCategory.length - 1 ? ',' : '') + '\n';
    });
    
    code += '  ]\n';
    code += '};';
    
    return code;
  };
  
  // Function to generate code export for all resources
  const generateResourcesCode = () => {
    // Get all unique category IDs
    const categoryIds = [...new Set(resources.map(r => r.category))];
    console.log('Context - Generating code for categories:', categoryIds);
    
    // Generate code for each category
    const codeMap = categoryIds.reduce((codeMap, categoryId) => {
      console.log(`Generating code for category: ${categoryId}`);
      const code = generateResourcesCodeForCategory(categoryId);
      console.log(`Generated code for ${categoryId}: ${code ? 'Success' : 'Empty'}`);
      codeMap[categoryId] = code;
      return codeMap;
    }, {});
    
    console.log('Generated code map keys:', Object.keys(codeMap));
    return codeMap;
  };
  
  // Function to generate the index file that imports all categories
  const generateResourceIndexCode = () => {
    // Get all unique category IDs with resources
    const categoryIds = [...new Set(resources.map(r => r.category))];
    
    let code = '// Import all resource categories\n';
    
    // Generate imports
    categoryIds.forEach(categoryId => {
      const safeId = categoryId.replace(/-/g, '_');
      code += 'import ' + safeId + ' from \'./lists/' + categoryId + '\';\n';
    });
    
    code += '\n// Export individual category objects\n';
    code += 'export const resourceCategories = [\n';
    
    // Generate category objects
    categoryIds.forEach((categoryId, index) => {
      const category = categories.find(c => c.id === categoryId) || { 
        id: categoryId, 
        title: categoryId.charAt(0).toUpperCase() + categoryId.slice(1), 
        description: '',
        resources: []
      };
      
      code += '  {\n';
      code += '    id: ' + JSON.stringify(category.id) + ',\n';
      code += '    title: ' + JSON.stringify(category.title) + ',\n';
      code += '    description: ' + JSON.stringify(category.description || '') + ',\n';
      code += '    resources: ' + categoryId.replace(/-/g, '_') + '.resources\n';
      code += '  }' + (index < categoryIds.length - 1 ? ',' : '') + '\n';
    });
    
    code += ']';
    code += ';\n\n';
    code += '// Export flattened resource list\n';
    code += 'export default resourceCategories.flatMap(category => category.resources);';
    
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
    generateResourcesCode,
    generateResourcesCodeForCategory,
    generateResourceIndexCode
  };

  return (
    <ResourcesContext.Provider value={value}>
      {children}
    </ResourcesContext.Provider>
  );
};