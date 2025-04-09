import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { exercisesData } from '../../../data/exercises/exercisesData';
import { useExercises } from '../../../contexts/ExerciseContext';
import Toast from '../../ui/Toast';
import { formatExerciseToJsCode } from '../../../utils/debug/codeFormatter';
import './ExerciseDebugPage.css';
import ExerciseEditor from './ExerciseEditor';

const ExerciseDebugPage = () => {
  const navigate = useNavigate();
  const { exercises, addExercise, updateExercise, resetExercises, hasTemporaryChanges, generateExerciseCode } = useExercises();
  const [selectedExerciseId, setSelectedExerciseId] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const [jsonExport, setJsonExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  
  // Handle exercise selection
  const handleExerciseSelect = (exerciseId) => {
    setIsCreatingNew(false);
    setSelectedExerciseId(exerciseId);
    const exercise = exercises.find(ex => ex.id === exerciseId);
    setSelectedExercise(JSON.parse(JSON.stringify(exercise))); // Deep copy
    setShowExport(false);
  };
  
  // Handle creating a new exercise
  const handleCreateNew = () => {
    setIsCreatingNew(true);
    setSelectedExerciseId(null);
    
    // Create a blank exercise template
    const newExercise = {
      id: `exercise-${exercises.length + 1}`,
      title: 'New Exercise',
      questions: []
    };
    
    // Add the exercise to the context
    addExercise(newExercise);
    
    setSelectedExercise(newExercise);
    setShowExport(false);
  };
  
  // Handle updating the exercise
  const handleExerciseUpdate = (updatedExercise) => {
    // First, make sure we have a valid updatedExercise
    if (!updatedExercise) return;
    
    // Then, make sure selectedExercise exists before comparing
    if (!selectedExercise) {
      setSelectedExercise(updatedExercise);
      return;
    }
    
    // Prevent unnecessary re-renders by checking if there's an actual change
    try {
      if (JSON.stringify(updatedExercise) !== JSON.stringify(selectedExercise)) {
        setSelectedExercise(updatedExercise);
        // Update the exercise in the context
        updateExercise(updatedExercise);
      }
    } catch (e) {
      // If JSON stringify fails (e.g., circular references), just update
      setSelectedExercise(updatedExercise);
      updateExercise(updatedExercise);
    }
  };
  
  // Generate code export
  const generateExport = (exercise = selectedExercise) => {
    if (!exercise) return;
    
    // Use the centralized formatting utility
    const formattedExercise = formatExerciseToJsCode(exercise);
    
    setJsonExport(formattedExercise);
    setShowExport(true);
  };
  
  // Copy export to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonExport)
      .then(() => {
        setToast({
          show: true,
          message: 'Exercise code copied to clipboard!',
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
    <div className="exercise-debug-page">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="exercise-debug-header">
        <h2 className="page-title">Exercise Editor</h2>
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
        the exercisesData.js file in the codebase.</p>
      </div>
      
      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh. 
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}
      
      <div className="exercise-debug-content">
        <div className="exercise-selector">
          <h3>Select an Exercise</h3>
          <div className="exercise-list">
            {exercises.map(exercise => (
              <div 
                key={exercise.id}
                className={`exercise-item ${selectedExerciseId === exercise.id ? 'selected' : ''}`}
                onClick={() => handleExerciseSelect(exercise.id)}
              >
                <h4>{exercise.title}</h4>
                <p>{exercise.questions.length} questions</p>
              </div>
            ))}
            
            <div 
              className={`exercise-item create-new ${isCreatingNew ? 'selected' : ''}`}
              onClick={handleCreateNew}
            >
              <h4>+ Create New Exercise</h4>
              <p>Start with a blank template</p>
            </div>
          </div>
        </div>
        
        <div className="exercise-editor-container">
          {selectedExercise ? (
            <>
              <div className="editor-header">
                <h3>{isCreatingNew ? 'Create New Exercise' : `Editing: ${selectedExercise.title}`}</h3>
                
                <div className="editor-actions">
                  <button 
                    className="generate-export-btn"
                    onClick={() => generateExport()}
                  >
                    Generate Code
                  </button>
                  
                  {showExport && (
                    <button 
                      className="copy-export-btn"
                      onClick={copyToClipboard}
                    >
                      Copy to Clipboard
                    </button>
                  )}
                </div>
              </div>
              
              <ExerciseEditor 
                key={selectedExercise.id || 'new-exercise'}
                exercise={selectedExercise}
                onUpdate={handleExerciseUpdate}
              />
              
              {showExport && (
                <div className="export-container">
                  <h3>Generated Code</h3>
                  <div className="export-code">
                    <pre>{jsonExport}</pre>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="no-exercise-selected">
              <p>Select an exercise to edit or create a new one</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExerciseDebugPage;