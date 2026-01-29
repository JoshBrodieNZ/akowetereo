import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLessons } from '../../../contexts/LessonContext';
import LessonSelector from './LessonSelector';
import LessonEditor from './LessonEditor';
import Toast from '../../ui/Toast';
import { formatLessonToJsCode } from '../../../utils/debug/codeFormatter';
import './LessonDebugPage.css';

const LessonDebugPage = () => {
  const navigate = useNavigate();
  const { lessons, addLesson, updateLesson, hasTemporaryChanges, loadLesson } = useLessons();
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [editedLesson, setEditedLesson] = useState(null);
  const [lessonExport, setLessonExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [showLessonSelector, setShowLessonSelector] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  // Handle lesson selection
  const handleLessonSelect = async (lessonId) => {
    setSelectedLessonId(lessonId);

    // Check if we have the full lesson loaded (with content)
    let lesson = lessons.find(lesson => lesson.id === lessonId);

    if (lesson) {
      // If content is missing, load it
      if (!lesson.content) {
        setToast({
          show: true,
          message: 'Loading lesson content...',
          type: 'info'
        });
        try {
          // Load full content
          const fullLesson = await loadLesson(lessonId);
          if (fullLesson) {
            lesson = fullLesson;
          }
        } catch (e) {
          console.error("Failed to load lesson:", e);
          setToast({
            show: true,
            message: 'Failed to load lesson content.',
            type: 'error'
          });
          return;
        }
      }

      // At this point, lesson should have content
      setEditedLesson(JSON.parse(JSON.stringify(lesson)));
      setShowExport(false);

      // Collapse the lesson selector to focus on editing
      setShowLessonSelector(false);
    }
  };

  // Actually, I need to update the component destructuring too.
  // Let's do this in two steps or a larger block.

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

    // Add the new lesson to the context
    addLesson(newLesson);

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
    // Use a callback version of setState to ensure we're working with the latest state
    setEditedLesson(prevLesson => {
      // If we're updating the same lesson ID, merge the changes
      if (prevLesson && prevLesson.id === updatedLesson.id) {
        // Update the lesson in the context
        updateLesson(updatedLesson);
        return updatedLesson;
      }
      // Otherwise, it's a new lesson selection
      return updatedLesson;
    });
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

    // Use the centralized formatting utility
    const exportText = formatLessonToJsCode(lessonForExport);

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

      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh.
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}

      <div className="lesson-selector-container">
        <div className="selector-header">
          <h3>
            {selectedLessonId && !showLessonSelector ? (
              <button
                className="toggle-selector-btn"
                onClick={() => setShowLessonSelector(true)}
              >
                Show Lesson List
              </button>
            ) : "Lessons"}
          </h3>
          <button
            className="create-lesson-btn"
            onClick={handleCreateNewLesson}
          >
            Create New Lesson
          </button>
        </div>

        {/* Only render lesson selector if showLessonSelector is true or no lesson is selected */}
        {(showLessonSelector || !selectedLessonId) && (
          <div className="selector-wrapper">
            <LessonSelector
              lessons={lessons}
              selectedLessonId={selectedLessonId}
              onLessonSelect={handleLessonSelect}
            />
            {showLessonSelector && selectedLessonId && (
              <div className="selector-actions">
                <button
                  className="collapse-selector-btn"
                  onClick={() => setShowLessonSelector(false)}
                >
                  Hide Lesson List
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {editedLesson && (
        <>
          <div className="lesson-actions">
            <h3>Editing: {editedLesson.title}</h3>
            <button
              onClick={() => {
                // For the first click, just generate the export if needed
                if (!showExport) {
                  generateLessonExport(true);
                } else {
                  // For subsequent clicks when export is already visible, copy it
                  copyToClipboard(lessonExport, 'Lesson code copied to clipboard!');
                }
              }}
              className="export-btn"
            >
              {showExport ? 'Copy Code' : 'Generate Code'}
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