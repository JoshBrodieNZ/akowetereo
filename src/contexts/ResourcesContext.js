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
    const category = categories.find(c => c.id === categoryId);
    if (!category) return '';
    
    // Find resources for this category
    const resourcesInCategory = resources.filter(r => r.category === categoryId);
    if (resourcesInCategory.length === 0) return '';
    
    // Generate code for the category
    let code = '';
    
    code += `// ${category.title}
`;
    code += `export default {
`;
    code += `  id: '${category.id}',
`;
    code += `  title: '${category.title}',
`;
    code += `  description: '${category.description || ''}',
`;
    code += `  resources: [
`;
    
    resourcesInCategory.forEach((resource, index) => {
      code += `    {
`;
      code += `      id: '${resource.id}',
`;
      code += `      title: '${resource.title}',
`;
      code += `      url: '${resource.url || ''}',
`;
      code += `      imageSrc: '${resource.imageSrc || ''}',
`;
      code += `      blurb: ${JSON.stringify(resource.blurb || '')},
`;
      
      // Format the description to preserve markdown formatting
      const descriptionLines = resource.description.split('\n');
      if (descriptionLines.length === 1) {
        code += `      description: ${JSON.stringify(resource.description)},
`;
      } else {
        code += `      description: \`${resource.description.replace(/\`/g, '\\`')}\`,
`;
      }
      code += `      category: '${resource.category}',
`;
      code += `      tags: ${JSON.stringify(resource.tags)},
`;
      code += `      favorite: ${resource.favorite ? 'true' : 'false'}
`;
      code += `    }${index < resourcesInCategory.length - 1 ? ',' : ''}
`;
    });
    
    code += `  ]
`;
    code += `};`;
    
    return code;
  };
  
  // Function to generate code export for all resources
  const generateResourcesCode = () => {
    // Get all unique category IDs
    const categoryIds = [...new Set(resources.map(r => r.category))];
    
    // Generate code for each category
    return categoryIds.reduce((codeMap, categoryId) => {
      codeMap[categoryId] = generateResourcesCodeForCategory(categoryId);
      return codeMap;
    }, {});
  };
  
  // Function to generate the index file that imports all categories
  const generateResourceIndexCode = () => {
    // Get all unique category IDs with resources
    const categoryIds = [...new Set(resources.map(r => r.category))];
    
    let code = '// Import all resource categories\n';
    
    // Generate imports
    categoryIds.forEach(categoryId => {
      const category = categories.find(c => c.id === categoryId) || { title: categoryId };
      code += `import ${categoryId.replace(/-/g, '_')} from './lists/${categoryId}';
`;
    });
    
    code += '\n// Export individual category objects\n';
    code += 'export const resourceCategories = [';
    code += '\n';
    
    // Generate category objects
    categoryIds.forEach((categoryId, index) => {
      const category = categories.find(c => c.id === categoryId) || { 
        id: categoryId, 
        title: categoryId.charAt(0).toUpperCase() + categoryId.slice(1), 
        description: '',
        resources: []
      };
      
      code += `  {
`;
      code += `    id: '${category.id}',
`;
      code += `    title: '${category.title}',
`;
      code += `    description: '${category.description || ''}',
`;
      code += `    resources: ${categoryId.replace(/-/g, '_')}.resources
`;
      code += `  }${index < categoryIds.length - 1 ? ',' : ''}
`;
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