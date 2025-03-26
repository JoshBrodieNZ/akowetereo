import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { exercisesData } from '../../../data/exercises/exercisesData';
import Toast from '../../ui/Toast';
import './ExerciseDebugPage.css';
import ExerciseEditor from './ExerciseEditor';

const ExerciseDebugPage = () => {
  const navigate = useNavigate();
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
    const exercise = exercisesData.find(ex => ex.id === exerciseId);
    setSelectedExercise(JSON.parse(JSON.stringify(exercise))); // Deep copy
    setShowExport(false);
  };
  
  // Handle creating a new exercise
  const handleCreateNew = () => {
    setIsCreatingNew(true);
    setSelectedExerciseId(null);
    
    // Create a blank exercise template
    const newExercise = {
      id: `exercise-${exercisesData.length + 1}`,
      title: 'New Exercise',
      questions: []
    };
    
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
      }
    } catch (e) {
      // If JSON stringify fails (e.g., circular references), just update
      setSelectedExercise(updatedExercise);
    }
  };
  
  // Generate code export
  const generateExport = (exercise = selectedExercise) => {
    if (!exercise) return;
    
    // Format the exercise as JS code
    const formatValue = (value) => {
      if (typeof value === 'string') {
        // Escape quotes and handle line breaks
        const escapedValue = value
          .replace(/'/g, "\\'")
          .replace(/"/g, '\\"')
          .replace(/\n/g, '\\n');
        
        return `'${escapedValue}'`;
      } else if (Array.isArray(value)) {
        return `[\n      ${value.map(item => formatValue(item)).join(',\n      ')}\n    ]`;
      } else if (typeof value === 'object' && value !== null) {
        const entries = Object.entries(value).map(([key, val]) => {
          return `${key}: ${formatValue(val)}`;
        });
        return `{\n      ${entries.join(',\n      ')}\n    }`;
      }
      
      return value;
    };
    
    // Format questions
    const formattedQuestions = exercise.questions.map(question => {
      const entries = Object.entries(question).map(([key, val]) => {
        if (key === 'pairs' && Array.isArray(val)) {
          // Special formatting for pairs
          const formattedPairs = val.map(pair => {
            return `{ left: '${pair.left}', right: '${pair.right}' }`;
          }).join(',\n          ');
          
          return `${key}: [\n          ${formattedPairs}\n        ]`;
        } else {
          return `${key}: ${formatValue(val)}`;
        }
      });
      
      return `{\n        ${entries.join(',\n        ')}\n      }`;
    }).join(',\n      ');
    
    // Format the complete exercise
    const formattedExercise = `{
  id: '${exercise.id}',
  title: '${exercise.title}',
  questions: [
      ${formattedQuestions}
  ]
}`;
    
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
      
      <div className="exercise-debug-content">
        <div className="exercise-selector">
          <h3>Select an Exercise</h3>
          <div className="exercise-list">
            {exercisesData.map(exercise => (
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