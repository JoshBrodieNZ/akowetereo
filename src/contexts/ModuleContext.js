import { fetchModules } from '../data/modules';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

import { formatObjectToJson } from '../utils/debug/codeFormatter';

/**
 * ModuleContext
 * 
 * This context provides access to module data with support for temporary changes.
 * It handles state management for module editing, including:
 * - Local state caching for modules
 * - Tracking whether temporary changes have been made
 * - CRUD operations for modules
 * - Reset functionality to restore original data
 * - Code generation utilities for exporting edited content
 */
const ModuleContext = createContext();

export default ModuleContext;

export const useModules = () => useContext(ModuleContext);

export const ModuleProvider = ({ children }) => {
  // Initialize with empty array
  const [modules, setModules] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Track if temporary changes have been made
  const [hasTemporaryChanges, setHasTemporaryChanges] = useState(false);

  // Fetch modules on mount
  useEffect(() => {
    const loadModules = async () => {
      try {
        setIsLoading(true);
        const data = await fetchModules();
        setModules(data);
      } catch (error) {
        console.error("Error loading modules:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadModules();
  }, []);

  // CRUD operations for modules
  const addModule = (newModule) => {
    setModules(prev => [...prev, newModule]);
    setHasTemporaryChanges(true);
  };

  const updateModule = (updatedModule) => {
    setModules(prev => 
      prev.map(module => module.id === updatedModule.id ? updatedModule : module)
    );
    setHasTemporaryChanges(true);
  };

  const deleteModule = (moduleId) => {
    setModules(prev => prev.filter(module => module.id !== moduleId));
    setHasTemporaryChanges(true);
  };


  // Reset to original data (re-fetch)
  const resetModules = async () => {
    try {
      const data = await fetchModules(true);
      setModules(data);
      setHasTemporaryChanges(false);
    } catch (error) {
      console.error("Error resetting modules:", error);
    }
  };

  // Helper function to find a module by ID
  const findModuleById = useCallback((moduleId) => {
    return modules.find(module => module.id === moduleId);
  }, [modules]);

  // Helper function to find a module by lesson ID
  const findModuleByLessonId = useCallback((lessonId) => {
    return modules.find(module => module && module.lessons && module.lessons.includes(lessonId));
  }, [modules]);

  // Generate code for modules
  const generateModulesCode = () => {
    return formatObjectToJson(modules);
  };

  return (
    <ModuleContext.Provider value={{
      modules,
      isLoading,
      hasTemporaryChanges,
      addModule,
      updateModule,
      deleteModule,
      resetModules,
      findModuleById,
      findModuleByLessonId,
      generateModulesCode
    }}>
      {children}
    </ModuleContext.Provider>
  );
};