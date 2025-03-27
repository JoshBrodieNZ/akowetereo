import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessonsData } from '../../../data/lessons';
import LessonSelector from './LessonSelector';
import LessonEditor from './LessonEditor';
import Toast from '../../ui/Toast';
import './LessonDebugPage.css';

const LessonDebugPage = () => {
  const navigate = useNavigate();
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [editedLesson, setEditedLesson] = useState(null);
  const [lessonExport, setLessonExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle lesson selection
  const handleLessonSelect = (lessonId) => {
    setSelectedLessonId(lessonId);
    
    // Find the selected lesson and create a deep copy to edit
    const lesson = lessonsData.find(lesson => lesson.id === lessonId);
    if (lesson) {
      setEditedLesson(JSON.parse(JSON.stringify(lesson)));
      setShowExport(false);
    }
  };
  
  // Create a new empty lesson
  const handleCreateNewLesson = () => {
    // Generate a new lesson ID based on the current date/time
    const currentTime = new Date();
    const newLessonId = `lesson-new-${currentTime.getTime()}`;
    
    // Create an empty lesson with the required fields
    const newLesson = {
      id: newLessonId,
      title: 'New Lesson',
      description: 'Description of this new lesson',
      exercise: '',
      validated: false,
      content: [
        {
          title: 'First Slide',
          text: '## New Lesson Content\n\nThis is the first slide of your new lesson. Edit this content to get started.'
        }
      ]
    };
    
    // Set the new lesson as the current edited lesson
    setSelectedLessonId(newLessonId);
    setEditedLesson(newLesson);
    setShowExport(false);
    
    // Show a toast message to confirm creation
    setToast({
      show: true,
      message: 'New lesson created. Edit the content and copy the code when finished.',
      type: 'success'
    });
  };
  
  // Handle changes to the edited lesson
  const handleLessonChange = (updatedLesson) => {
    setEditedLesson(updatedLesson);
    setShowExport(false);
  };
  
  // Generate code export
  const generateLessonExport = (showWarnings = true) => {
    if (!editedLesson) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No lesson to export. Please select a lesson first.',
          type: 'warning'
        });
      }
      return;
    }
    
    // Create a deep copy of the lesson to modify for export
    const lessonForExport = JSON.parse(JSON.stringify(editedLesson));
    
    // Convert to JSON with proper spacing
    const lessonJson = JSON.stringify(lessonForExport, null, 2);
    
    // Convert to JavaScript object syntax
    let jsObjectCode = lessonJson
      .replace(/"([^"]+)":/g, '$1:'); // Remove quotes from property names

    // String handling - always use backticks for text that contains newlines or apostrophes
    jsObjectCode = jsObjectCode
      // First handle all text that contains newlines or apostrophes with backticks (maintaining the newlines)
      .replace(/"((?:[^"]|\\")*?)\\n((?:[^"]|\\")*?)"/gs, '`$1\n$2`') // Replace \n with actual newlines
      .replace(/"((?:[^"]|\\")*?)'((?:[^"]|\\")*?)"/gs, '`$1\'$2`') // Preserve apostrophes
      // Handle remaining strings with backticks to ensure consistency
      .replace(/"([^"]+)"/g, '`$1`')
      // Fix empty strings
      .replace(/""/g, '``')
    
    const exportText = `// ${editedLesson.title}
export default ${jsObjectCode};`;
    
    setLessonExport(exportText);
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
    <div className="lesson-debug-page">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="lesson-debug-header">
        <h2 className="page-title">Lesson Debug Tool</h2>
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
        the appropriate files in the codebase.</p>
      </div>
      
      <div className="lesson-selector-container">
        <div className="selector-header">
          <h3>Lessons</h3>
          <button 
            className="create-lesson-btn"
            onClick={handleCreateNewLesson}
          >
            Create New Lesson
          </button>
        </div>
        
        <LessonSelector 
          lessons={lessonsData}
          selectedLessonId={selectedLessonId}
          onLessonSelect={handleLessonSelect}
        />
      </div>
      
      {editedLesson && (
        <>
          <div className="lesson-actions">
            <h3>Editing: {editedLesson.title}</h3>
            <button 
              onClick={() => {
                generateLessonExport(true);
                setTimeout(() => {
                  if (lessonExport) {
                    copyToClipboard(lessonExport, 'Lesson code copied to clipboard!');
                  }
                }, 100);
              }}
              className="export-btn"
            >
              Copy Code
            </button>
          </div>
          
          <LessonEditor 
            lesson={editedLesson}
            onLessonChange={handleLessonChange}
          />
          
          {/* Hidden textarea for copy operation */}
          <div className="hidden-export-content" style={{ display: 'none' }}>
            <textarea 
              id="lessonExportArea"
              value={lessonExport}
              readOnly
            />
          </div>
        </>
      )}
    </div>
  );
};

export default LessonDebugPage;