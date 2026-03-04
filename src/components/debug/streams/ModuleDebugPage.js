import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLessons } from '../../../contexts/LessonContext';
import { useModules } from '../../../contexts/ModuleContext';
import ModuleEditor from './ModuleEditor';
import ModuleSelector from './ModuleSelector';
import Toast from '../../ui/Toast';
import './ModuleDebugPage.css';

const ModuleDebugPage = () => {
  const navigate = useNavigate();
  const { modules, addModule, updateModule, hasTemporaryChanges, generateModulesCode } = useModules();
  const { lessons } = useLessons();
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [editedModule, setEditedModule] = useState(null);
  const [moduleExport, setModuleExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle module selection
  const handleModuleSelect = (moduleId) => {
    setSelectedModuleId(moduleId);
    
    // Find the selected module and create a deep copy to edit
    const module = modules.find(module => module.id === moduleId);
    if (module) {
      setEditedModule(JSON.parse(JSON.stringify(module)));
      setShowExport(false);
    }
  };
  
  // Create a new empty module
  const handleCreateNewModule = () => {
    // Generate a new module ID based on the current date/time
    const currentTime = new Date();
    const newModuleId = `module-new-${currentTime.getTime()}`;
    
    // Create an empty module with the required fields
    const newModule = {
      id: newModuleId,
      title: 'New Module',
      description: 'Description of this new module',
      level: 1,
      lessons: [],
      wrapUpContent: {
        title: 'Module Complete!',
        summary: 'You\'ve completed this module!',
        keyPoints: [
          'Key point 1',
          'Key point 2',
          'Key point 3'
        ],
        nextSteps: 'Continue to the next module to learn more.'
      }
    };
    
    // Add the module to the context
    addModule(newModule);
    
    // Set the new module as the current edited module
    setSelectedModuleId(newModuleId);
    setEditedModule(newModule);
    setShowExport(false);
    
    // Show a toast message to confirm creation
    setToast({
      show: true,
      message: 'New module created. Edit the content and copy the code when finished.',
      type: 'success'
    });
  };
  
  // Handle changes to the edited module
  const handleModuleChange = (updatedModule) => {
    setEditedModule(updatedModule);
    // Update the module in the context
    updateModule(updatedModule);
    setShowExport(false);
  };
  
  // Generate code export
  const generateModuleExport = (showWarnings = true) => {
    if (!editedModule) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No module to export. Please select a module first.',
          type: 'warning'
        });
      }
      return;
    }
    
    // Use the context's code generation utility
    const exportText = generateModulesCode();
    
    setModuleExport(exportText);
    setShowExport(true);
  };
  
  // Copy text to clipboard
  const copyToClipboard = (text, successMessage) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setToast({
          show: true,
          message: successMessage,
          type: 'success'
        });
      })
      .catch(err => {
        setToast({
          show: true,
          message: 'Failed to copy to clipboard: ' + err.message,
          type: 'error'
        });
      });
  };
  
  return (
    <div className="module-debug-page">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="module-debug-header">
        <h2 className="page-title">Module Editor</h2>
        <button 
          className="back-to-dashboard"
          onClick={() => navigate('/debug')}
        >
          Back to Debug Dashboard
        </button>
      </div>
      
      <div className="debug-warning">
        <p><strong>Note:</strong> This tool is for development purposes only. Changes made here 
        will not be saved to the application. You must copy the exported code and manually update 
        the modules.json file in the codebase.</p>
      </div>
      
      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh. 
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}
      
      <div className="module-selector-container">
        <div className="selector-header">
          <h3>Modules</h3>
          <button 
            className="create-module-btn"
            onClick={handleCreateNewModule}
          >
            Create New Module
          </button>
        </div>
        
        <ModuleSelector 
          modules={modules} 
          selectedModuleId={selectedModuleId}
          onModuleSelect={handleModuleSelect}
        />
      </div>
      
      {editedModule && (
        <>
          <div className="module-actions">
            <h3>Editing: {editedModule.title}</h3>
            <button 
              onClick={() => {
                // For the first click, just generate the export if needed
                if (!showExport) {
                  generateModuleExport(true);
                } else {
                  // For subsequent clicks when export is already visible, copy it
                  copyToClipboard(moduleExport, 'Module JSON copied to clipboard!');
                }
              }}
              className="export-btn"
            >
              {showExport ? 'Copy modules JSON' : 'Generate modules JSON'}
            </button>
          </div>
          
          <ModuleEditor 
            module={editedModule}
            allLessons={lessons}
            onModuleChange={handleModuleChange}
          />
          
          {/* Hidden textarea for copy operation */}
          <div className="hidden-export-content" style={{ display: 'none' }}>
            <textarea 
              id="moduleExportArea"
              value={moduleExport}
              readOnly
            />
          </div>
        </>
      )}
    </div>
  );
};

export default ModuleDebugPage;