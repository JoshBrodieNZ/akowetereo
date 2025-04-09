import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessonStreams } from '../../../data/lessons/streams';
import { lessonsData } from '../../../data/lessons';
import { useStreams } from '../../../contexts/StreamContext';
import StreamEditor from './StreamEditor';
import StreamSelector from './StreamSelector';
import Toast from '../../ui/Toast';
import { formatObjectToJsCode } from '../../../utils/debug/codeFormatter';
import './StreamDebugPage.css';

const StreamDebugPage = () => {
  const navigate = useNavigate();
  const { streams, addStream, updateStream, resetStreams, hasTemporaryChanges, generateStreamsCode } = useStreams();
  const [selectedStreamId, setSelectedStreamId] = useState(null);
  const [editedStream, setEditedStream] = useState(null);
  const [streamExport, setStreamExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle stream selection
  const handleStreamSelect = (streamId) => {
    setSelectedStreamId(streamId);
    
    // Find the selected stream and create a deep copy to edit
    const stream = streams.find(stream => stream.id === streamId);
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
    
    // Add the stream to the context
    addStream(newStream);
    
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
    // Update the stream in the context
    updateStream(updatedStream);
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
    
    // Use the context's code generation utility
    const exportText = generateStreamsCode();
    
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
      
      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh. 
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}
      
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
          streams={streams}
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
                // For the first click, just generate the export if needed
                if (!showExport) {
                  generateStreamExport(true);
                } else {
                  // For subsequent clicks when export is already visible, copy it
                  copyToClipboard(streamExport, 'Stream code copied to clipboard!');
                }
              }}
              className="export-btn"
            >
              {showExport ? 'Copy Full streams.js Code' : 'Generate streams.js Code'}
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