import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVocab } from '../../../contexts/VocabContext';
import { useLessons } from '../../../contexts/LessonContext';
import { useModules } from '../../../contexts/ModuleContext';
import { useStreams } from '../../../contexts/StreamContext';
import { useExercises } from '../../../contexts/ExerciseContext';
import { useGrammarTerms } from '../../../contexts/GrammarTermsContext';
import { useResources } from '../../../contexts/ResourcesContext';
import Toast from '../../ui/Toast';
import './DebugDashboard.css';

const DebugDashboard = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Get reset functions from all contexts
  const { resetVocab, hasTemporaryChanges: hasVocabChanges } = useVocab();
  const { resetLessons, hasTemporaryChanges: hasLessonChanges } = useLessons();
  const { resetModules, hasTemporaryChanges: hasModuleChanges } = useModules();
  const { resetStreams, hasTemporaryChanges: hasStreamChanges } = useStreams();
  const { resetExercises, hasTemporaryChanges: hasExerciseChanges } = useExercises();
  const { resetTerms, hasTemporaryChanges: hasTermChanges } = useGrammarTerms();
  const { resetResources, hasTemporaryChanges: hasResourceChanges } = useResources();
  
  // Determine if any changes exist in any context
  const hasAnyTemporaryChanges = hasVocabChanges || hasLessonChanges || 
    hasModuleChanges || hasStreamChanges || hasExerciseChanges || hasTermChanges || hasResourceChanges;
    
  // Reset all data
  const handleResetAllData = () => {
    resetVocab();
    resetLessons();
    resetModules();
    resetStreams();
    resetExercises();
    resetTerms();
    resetResources();
    
    setToast({
      show: true,
      message: 'All temporary changes have been reset to original data.',
      type: 'success'
    });
  };

  return (
    <div className="debug-dashboard">
      <h2 className="page-title">Debug Tools</h2>
      
      <div className="debug-warning">
        <p><strong>Note:</strong> These tools are for development purposes only. Changes made here 
        will not be saved to the application. You must copy the exported code and manually update 
        the appropriate files in the codebase.</p>
      </div>
      
      {hasAnyTemporaryChanges && (
        <div className="central-temp-changes-warning">
          <div className="warning-content">
            <p>
              <strong>Temporary Changes Detected:</strong> Some debug editors contain unsaved changes 
              that will be lost on page refresh. These changes are available throughout the application 
              but are not permanent.
            </p>
          </div>
          <button 
            type="button" 
            className="reset-all-btn" 
            onClick={handleResetAllData}
          >
            Reset All Data
          </button>
        </div>
      )}
      
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="debug-tools-grid">
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/vocabulary')}
        >
          <h3>Vocabulary Editor</h3>
          <p>Edit vocabulary lists and words</p>
          <ul>
            <li>Manage vocabulary lists</li>
            <li>Add, edit, or remove words</li>
            <li>Validate vocabulary entries</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/lessons')}
        >
          <h3>Lesson Editor</h3>
          <p>Edit lessons, slides, and sentence breakdowns</p>
          <ul>
            <li>Manage lesson content and slides</li>
            <li>Edit example sentences</li>
            <li>Create sentence breakdowns</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/modules')}
        >
          <h3>Module Editor</h3>
          <p>Manage lesson modules and progression</p>
          <ul>
            <li>Create and edit modules</li>
            <li>Organize lessons into modules</li>
            <li>Edit module wrap-up content</li>
            <li>Manage level progression</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/exercises')}
        >
          <h3>Exercise Editor</h3>
          <p>Create and edit learning exercises</p>
          <ul>
            <li>Create different exercise types</li>
            <li>Edit multiple choice questions</li>
            <li>Create matching and word arrangement activities</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/grammar')}
        >
          <h3>Grammar Editor</h3>
          <p>Edit grammar terms and hierarchies</p>
          <ul>
            <li>Manage grammar term definitions</li>
            <li>Edit parent/child relationships</li>
            <li>Manage related terms</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/markdown-test')}
        >
          <h3>Markdown Parser Test</h3>
          <p>Test new React-friendly Markdown implementation</p>
          <ul>
            <li>View custom glossary link parsing</li>
            <li>Test vocabulary list references</li>
            <li>Verify table and formatting support</li>
            <li>Compare with original component</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/resource-editor')}
        >
          <h3>Resource Editor</h3>
          <p>Edit Further Study materials</p>
          <ul>
            <li>Manage external learning resources</li>
            <li>Add books and online references</li>
            <li>Categorize resources by type</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DebugDashboard;