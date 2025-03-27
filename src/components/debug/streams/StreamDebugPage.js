import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessonStreams } from '../../../data/lessons/streams';
import { lessonsData } from '../../../data/lessons';
import StreamEditor from './StreamEditor';
import StreamSelector from './StreamSelector';
import Toast from '../../ui/Toast';
import './StreamDebugPage.css';

const StreamDebugPage = () => {
  const navigate = useNavigate();
  const [selectedStreamId, setSelectedStreamId] = useState(null);
  const [editedStream, setEditedStream] = useState(null);
  const [streamExport, setStreamExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle stream selection
  const handleStreamSelect = (streamId) => {
    setSelectedStreamId(streamId);
    
    // Find the selected stream and create a deep copy to edit
    const stream = lessonStreams.find(stream => stream.id === streamId);
    if (stream) {
      setEditedStream(JSON.parse(JSON.stringify(stream)));
      setShowExport(false);
    }
  };
  
  // Create a new empty stream
  const handleCreateNewStream = () => {
    // Generate a new stream ID based on the current date/time
    const currentTime = new Date();
    const newStreamId = `stream-new-${currentTime.getTime()}`;
    
    // Create an empty stream with the required fields
    const newStream = {
      id: newStreamId,
      title: 'New Stream',
      description: 'Description of this new stream',
      level: 1,
      lessons: [],
      wrapUpContent: {
        title: 'Stream Complete!',
        summary: 'You\'ve completed this stream!',
        keyPoints: [
          'Key point 1',
          'Key point 2',
          'Key point 3'
        ],
        nextSteps: 'Continue to the next stream to learn more.'
      }
    };
    
    // Set the new stream as the current edited stream
    setSelectedStreamId(newStreamId);
    setEditedStream(newStream);
    setShowExport(false);
    
    // Show a toast message to confirm creation
    setToast({
      show: true,
      message: 'New stream created. Edit the content and copy the code when finished.',
      type: 'success'
    });
  };
  
  // Handle changes to the edited stream
  const handleStreamChange = (updatedStream) => {
    setEditedStream(updatedStream);
    setShowExport(false);
  };
  
  // Generate code export
  const generateStreamExport = (showWarnings = true) => {
    if (!editedStream) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No stream to export. Please select a stream first.',
          type: 'warning'
        });
      }
      return;
    }
    
    // Create a deep copy of the stream to modify for export
    const streamForExport = JSON.parse(JSON.stringify(editedStream));
    
    // Convert to JSON with proper spacing
    const streamJson = JSON.stringify(streamForExport, null, 2);
    
    // Convert to JavaScript object syntax
    let jsObjectCode = streamJson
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
    
    // Create a complete file content that could replace the streams.js file
    // We want to make it easy to update the lessonStreams array with the new/updated stream
    
    // First, create a representation of the updated streams array
    const updatedStreams = lessonStreams.map(stream => 
      stream.id === editedStream.id ? editedStream : stream
    );
    
    // If this is a new stream that doesn't exist in the original array, add it
    if (!lessonStreams.find(stream => stream.id === editedStream.id)) {
      updatedStreams.push(editedStream);
    }
    
    // Convert the entire array to string representation
    const streamsArrayString = JSON.stringify(updatedStreams, null, 2)
      .replace(/"([^"]+)":/g, '$1:')
      .replace(/"((?:[^"]|\\")*?)\\n((?:[^"]|\\")*?)"/gs, '`$1\n$2`')
      .replace(/"((?:[^"]|\\")*?)'((?:[^"]|\\")*?)"/gs, '`$1\'$2`')
      .replace(/"([^"]+)"/g, '`$1`')
      .replace(/""/g, '``');
    
    // Create the export text
    const exportText = `/**
 * Lesson Streams
 * 
 * This file defines the lesson streams that group lessons into logical progression paths.
 * Each stream has its own set of lessons and a wrap-up content.
 */

/**
 * Lesson stream structure
 * @typedef {Object} LessonStream
 * @property {string} id - Unique identifier for the stream
 * @property {string} title - Display title of the stream
 * @property {string} description - Short description of the stream's content
 * @property {number} level - Level indicator (1=beginner, 2=intermediate, etc.)
 * @property {string[]} lessons - Array of lesson IDs included in this stream
 * @property {Object} wrapUpContent - Content for the stream's wrap-up page
 * @property {string} wrapUpContent.title - Title of the wrap-up page
 * @property {string} wrapUpContent.summary - Summary text of what was learned
 * @property {string[]} wrapUpContent.keyPoints - Key points or concepts from the stream
 * @property {string} wrapUpContent.nextSteps - Guidance on what to do next
 */

export const lessonStreams = ${streamsArrayString};

/**
 * Find a stream by its ID
 * @param {string} streamId - ID of the stream to find
 * @returns {LessonStream|null} The stream object or null if not found
 */
export const findStreamById = (streamId) => {
  return lessonStreams.find(stream => stream.id === streamId) || null;
};

/**
 * Find the stream that contains a specific lesson
 * @param {string} lessonId - ID of the lesson to find
 * @returns {LessonStream|null} The stream containing the lesson or null if not found
 */
export const findStreamByLessonId = (lessonId) => {
  return lessonStreams.find(stream => stream.lessons.includes(lessonId)) || null;
};

/**
 * Find the next stream after the specified stream
 * @param {string} currentStreamId - ID of the current stream
 * @returns {LessonStream|null} The next stream or null if there is none
 */
export const findNextStream = (currentStreamId) => {
  const currentIndex = lessonStreams.findIndex(stream => stream.id === currentStreamId);
  if (currentIndex === -1 || currentIndex === lessonStreams.length - 1) return null;
  
  return lessonStreams[currentIndex + 1];
};

/**
 * Get all available streams
 * @returns {LessonStream[]} Array of all stream objects
 */
export const getAllStreams = () => {
  return [...lessonStreams];
};

/**
 * Calculate the completion percentage for a stream
 * @param {string} streamId - ID of the stream
 * @param {string[]} completedLessons - Array of completed lesson IDs
 * @returns {number} Percentage of completion (0-100)
 */
export const calculateStreamCompletion = (streamId, completedLessons) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return 0;
  
  const completedInStream = stream.lessons.filter(lessonId => 
    completedLessons.includes(lessonId)
  ).length;
  
  return Math.round((completedInStream / stream.lessons.length) * 100);
};

/**
 * Check if a stream is fully completed
 * @param {string} streamId - ID of the stream
 * @param {string[]} completedLessons - Array of completed lesson IDs
 * @returns {boolean} True if all lessons in the stream are completed
 */
export const isStreamCompleted = (streamId, completedLessons) => {
  const stream = findStreamById(streamId);
  if (!stream || !stream.lessons.length) return false;
  
  return stream.lessons.every(lessonId => completedLessons.includes(lessonId));
};`;
    
    setStreamExport(exportText);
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
    <div className="stream-debug-page">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="stream-debug-header">
        <h2 className="page-title">Stream Editor</h2>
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
        the streams.js file in the codebase.</p>
      </div>
      
      <div className="stream-selector-container">
        <div className="selector-header">
          <h3>Streams</h3>
          <button 
            className="create-stream-btn"
            onClick={handleCreateNewStream}
          >
            Create New Stream
          </button>
        </div>
        
        <StreamSelector 
          streams={lessonStreams}
          selectedStreamId={selectedStreamId}
          onStreamSelect={handleStreamSelect}
        />
      </div>
      
      {editedStream && (
        <>
          <div className="stream-actions">
            <h3>Editing: {editedStream.title}</h3>
            <button 
              onClick={() => {
                generateStreamExport(true);
                setTimeout(() => {
                  if (streamExport) {
                    copyToClipboard(streamExport, 'Stream code copied to clipboard!');
                  }
                }, 100);
              }}
              className="export-btn"
            >
              Copy Full streams.js Code
            </button>
          </div>
          
          <StreamEditor 
            stream={editedStream}
            allLessons={lessonsData}
            onStreamChange={handleStreamChange}
          />
          
          {/* Hidden textarea for copy operation */}
          <div className="hidden-export-content" style={{ display: 'none' }}>
            <textarea 
              id="streamExportArea"
              value={streamExport}
              readOnly
            />
          </div>
        </>
      )}
    </div>
  );
};

export default StreamDebugPage;